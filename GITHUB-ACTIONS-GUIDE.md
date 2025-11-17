# GitHub Actions CI/CD Guide - Contact Center Dashboard

A comprehensive guide for understanding and using GitHub Actions in this project.

## Table of Contents
- [What is CI/CD?](#what-is-cicd)
- [GitHub Actions Basics](#github-actions-basics)
- [Your Current Pipeline](#your-current-pipeline)
- [How It Works](#how-it-works)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)
- [Advanced Features](#advanced-features)

---

## What is CI/CD?

### Continuous Integration (CI)
Automatically builds and tests your code every time you push changes. This helps:
- **Catch bugs early**: Tests run automatically before code reaches production
- **Maintain code quality**: Linting and formatting checks ensure consistent code
- **Prevent breaking changes**: Tests must pass before merging

### Continuous Deployment/Delivery (CD)
Automatically deploys your application after tests pass. This ensures:
- **Faster releases**: No manual deployment steps
- **Consistency**: Same deployment process every time
- **Reduced errors**: Automation eliminates human mistakes

---

## GitHub Actions Basics

### Core Concepts

#### 1. **Workflow**
A YAML file that defines automated processes (located in `.github/workflows/`)

#### 2. **Events** (Triggers)
Actions that start a workflow:
```yaml
on:
  push:                  # On every push
    branches: [main]     # Only on main branch
  pull_request:          # On pull requests
  schedule:              # On schedule (cron)
    - cron: '0 0 * * *'  # Daily at midnight
```

#### 3. **Jobs**
A set of steps that run on the same machine:
```yaml
jobs:
  backend-tests:         # Job name
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm test
```

#### 4. **Steps**
Individual tasks within a job:
```yaml
steps:
  - name: Checkout code          # Description
    uses: actions/checkout@v3    # Pre-built action
  
  - name: Run tests
    run: npm test                # Shell command
```

#### 5. **Actions**
Reusable units of code (like functions). Can be:
- **Official GitHub actions**: `actions/checkout@v3`
- **Community actions**: `codecov/codecov-action@v3`
- **Custom actions**: Your own reusable workflows

---

## Your Current Pipeline

### Workflow File: `.github/workflows/ci.yml`

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  backend-tests:
    # ... Backend testing job
  
  frontend-build:
    # ... Frontend testing and build job
  
  docker-build:
    # ... Docker image verification
    needs: [backend-tests, frontend-build]  # Runs after both jobs pass
```

### Workflow Visualization

```
PUSH/PR to main/develop
         |
         v
    ┌────┴────┐
    │         │
    v         v
Backend    Frontend
Tests      Build & Test
    │         │
    └────┬────┘
         v
    Docker Build
         |
         v
     SUCCESS ✓
```

---

## How It Works

### Job 1: Backend Tests

```yaml
backend-tests:
  name: Backend Tests
  runs-on: ubuntu-latest  # Uses Ubuntu virtual machine
  
  services:
    mysql:                # Starts MySQL container for tests
      image: mysql:8.0
      env:
        MYSQL_ROOT_PASSWORD: password
        MYSQL_DATABASE: test_db
      ports:
        - 3306:3306
      options: --health-cmd="mysqladmin ping"  # Waits until MySQL is ready
```

**What happens:**
1. GitHub spins up an Ubuntu virtual machine
2. Starts MySQL 8.0 in a Docker container
3. Waits for MySQL to be healthy
4. Runs your backend tests

**Steps breakdown:**
```yaml
steps:
  - uses: actions/checkout@v3        # Downloads your code
  
  - name: Setup PHP
    uses: shivammathur/setup-php@v2  # Installs PHP 8.2
    with:
      php-version: '8.2'
      extensions: mbstring, pdo, pdo_mysql  # Required PHP extensions
  
  - name: Install Composer Dependencies
    working-directory: ./backend
    run: composer install              # Installs PHP packages
  
  - name: Copy .env
    run: |
      cp .env.example .env
      php artisan key:generate         # Generates Laravel app key
  
  - name: Run Migrations
    run: php artisan migrate --force   # Creates database tables
  
  - name: Run Tests
    run: php artisan test              # Executes PHPUnit tests
```

### Job 2: Frontend Build, Lint & Test

```yaml
frontend-build:
  name: Frontend Build, Lint & Test
  runs-on: ubuntu-latest
  
  steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'                          # Caches node_modules
        cache-dependency-path: frontend/package-lock.json
```

**What the cache does:**
- First run: Downloads and installs all npm packages (~2-3 minutes)
- Subsequent runs: Uses cached packages (~10 seconds)
- Cache invalidates when `package-lock.json` changes

**Steps breakdown:**
```yaml
    - name: Install Dependencies
      run: npm ci              # Clean install (faster than npm install)
    
    - name: Run Linter
      run: npm run lint        # Checks code style and potential errors
    
    - name: Run Tests
      run: npm run test -- --run  # Runs Vitest tests once
    
    - name: Run Tests with Coverage
      run: npm run test:coverage -- --run
    
    - name: Upload Coverage Reports
      uses: codecov/codecov-action@v3   # Uploads to codecov.io (optional)
      with:
        files: ./frontend/coverage/coverage-final.json
        fail_ci_if_error: false  # Don't fail if upload fails
    
    - name: Build Application
      run: npm run build       # Creates production build
```

### Job 3: Docker Build Verification

```yaml
docker-build:
  name: Docker Build Verification
  runs-on: ubuntu-latest
  needs: [backend-tests, frontend-build]  # Only runs if both jobs pass
  
  steps:
    - uses: actions/checkout@v3
    
    - name: Set up Docker Buildx
      uses: docker/setup-buildx-action@v2  # Enhanced Docker build
    
    - name: Build Backend Image
      uses: docker/build-push-action@v4
      with:
        context: ./backend
        push: false              # Don't push to registry, just verify build
        tags: contact-center-backend:test
    
    - name: Build Frontend Image
      uses: docker/build-push-action@v4
      with:
        context: ./frontend
        push: false
        tags: contact-center-frontend:test
```

**Purpose**: Ensures Docker images can be built successfully before deployment

---

## Best Practices

### 1. **Use Specific Action Versions**

✅ **Recommended:**
```yaml
- uses: actions/checkout@v3
- uses: actions/setup-node@v3
```

❌ **Not recommended:**
```yaml
- uses: actions/checkout@main  # Unstable, may break
```

**Why?** Major versions (v3) get bug fixes but not breaking changes. Using `@main` can cause unexpected failures.

### 2. **Cache Dependencies**

```yaml
- name: Setup Node.js
  uses: actions/setup-node@v3
  with:
    cache: 'npm'  # Automatically caches node_modules
```

**Impact:**
- **Without cache**: 2-3 minutes to install dependencies
- **With cache**: 10-15 seconds

### 3. **Use Job Dependencies**

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    # ... test steps
  
  deploy:
    needs: test  # Only runs if 'test' job passes
    runs-on: ubuntu-latest
    # ... deployment steps
```

**Why?** Prevents deploying broken code.

### 4. **Fail Fast with Matrix Strategy**

```yaml
jobs:
  test:
    strategy:
      fail-fast: true  # Stop all jobs if one fails
      matrix:
        node: [16, 18, 20]
        os: [ubuntu-latest, windows-latest]
    runs-on: ${{ matrix.os }}
```

**Why?** Saves GitHub Actions minutes if a fundamental issue exists.

### 5. **Use Secrets for Sensitive Data**

```yaml
- name: Deploy to Production
  env:
    API_KEY: ${{ secrets.API_KEY }}  # Stored in GitHub Secrets
  run: ./deploy.sh
```

**How to add secrets:**
1. Go to repository **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Add name and value

### 6. **Optimize Workflows**

```yaml
on:
  push:
    branches: [main]
    paths-ignore:       # Don't run on documentation changes
      - '**.md'
      - 'docs/**'
```

### 7. **Use Concurrency Control**

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true  # Cancel old runs when new one starts
```

**Why?** Saves resources and speeds up feedback on pull requests.

---

## Viewing Workflow Results

### 1. **On GitHub**

1. Go to your repository
2. Click **Actions** tab
3. Click on a workflow run

**You'll see:**
- ✅ Green checkmark: Job passed
- ❌ Red X: Job failed
- 🟡 Yellow dot: Job running
- ⚪ Gray circle: Job pending

### 2. **Workflow Run Details**

Click on a run to see:
- **Jobs**: List of all jobs in the workflow
- **Annotations**: Linting errors, test failures
- **Logs**: Detailed output from each step

### 3. **Pull Request Checks**

When you open a PR, you'll see:
```
All checks have passed
✓ Backend Tests
✓ Frontend Build, Lint & Test
✓ Docker Build Verification
```

---

## Troubleshooting

### Common Issues

#### 1. **Tests pass locally but fail in CI**

**Cause**: Environment differences

**Solution:**
```yaml
# Add debugging steps
- name: Debug Environment
  run: |
    node --version
    npm --version
    php --version
    printenv
```

#### 2. **Database connection failed**

**Cause**: MySQL service not ready

**Solution:**
```yaml
services:
  mysql:
    options: >-
      --health-cmd="mysqladmin ping"
      --health-interval=10s
      --health-timeout=5s
      --health-retries=5  # Retry multiple times
```

#### 3. **Cache not working**

**Cause**: Cache key changed or corrupted

**Solution:**
```bash
# Manually clear cache in Actions tab → Caches
# Or update cache key:
```yaml
- uses: actions/cache@v3
  with:
    path: node_modules
    key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}-v2
```

#### 4. **Workflow doesn't trigger**

**Check:**
- Branch name matches trigger configuration
- Workflow file is in `.github/workflows/`
- YAML syntax is valid (use YAML validator)

---

## Advanced Features

### 1. **Artifacts**

Save build outputs between jobs:

```yaml
- name: Build Application
  run: npm run build

- name: Upload Build Artifacts
  uses: actions/upload-artifact@v4
  with:
    name: build-files
    path: dist/

# In another job:
- name: Download Build Artifacts
  uses: actions/download-artifact@v4
  with:
    name: build-files
```

**Use cases:**
- Share build outputs between jobs
- Download production builds for debugging
- Archive test results

### 2. **Matrix Strategy**

Test multiple configurations:

```yaml
jobs:
  test:
    strategy:
      matrix:
        node: [16, 18, 20]
        os: [ubuntu-latest, macos-latest, windows-latest]
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/setup-node@v3
        with:
          node-version: ${{ matrix.node }}
      - run: npm test
```

**Result**: Runs 9 jobs (3 Node versions × 3 operating systems)

### 3. **Reusable Workflows**

Create `.github/workflows/test.yml`:
```yaml
name: Reusable Test Workflow

on:
  workflow_call:
    inputs:
      node-version:
        required: true
        type: string

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/setup-node@v3
        with:
          node-version: ${{ inputs.node-version }}
      - run: npm test
```

Use in another workflow:
```yaml
jobs:
  test-node-16:
    uses: ./.github/workflows/test.yml
    with:
      node-version: '16'
```

### 4. **Environment Protection Rules**

Protect production deployments:

1. Go to **Settings** → **Environments**
2. Create **production** environment
3. Add protection rules:
   - Required reviewers
   - Wait timer
   - Allowed branches

```yaml
jobs:
  deploy:
    environment:
      name: production
      url: https://myapp.com
    steps:
      - run: ./deploy.sh
```

---

## Monitoring and Optimization

### Check Workflow Performance

1. Go to **Actions** → **Workflows**
2. Click on your workflow
3. View **Run duration** trends

### Optimize Costs

**GitHub Actions free tier:**
- 2,000 minutes/month for private repos
- Unlimited for public repos

**Tips to save minutes:**
1. Cache dependencies
2. Use `paths-ignore` to skip unnecessary runs
3. Use concurrency to cancel old runs
4. Run expensive tests only on main branch:

```yaml
on:
  push:
    branches: [main]  # Full test suite
  pull_request:       # Quick tests only
```

---

## Next Steps

### 1. **Add Deployment**

```yaml
jobs:
  deploy:
    needs: [backend-tests, frontend-build, docker-build]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'  # Only deploy from main
    steps:
      - name: Deploy to Server
        run: |
          echo "Deploying to production..."
          # Add your deployment commands
```

### 2. **Add Notifications**

```yaml
- name: Send Slack Notification
  uses: 8398a7/action-slack@v3
  with:
    status: ${{ job.status }}
    webhook_url: ${{ secrets.SLACK_WEBHOOK }}
  if: always()  # Send even if job fails
```

### 3. **Add Performance Testing**

```yaml
- name: Run Lighthouse CI
  uses: treosh/lighthouse-ci-action@v9
  with:
    urls: |
      http://localhost:3000
      http://localhost:3000/contacts
```

---

## Additional Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Awesome Actions](https://github.com/sdras/awesome-actions) - Curated list of actions
- [Actions Toolkit](https://github.com/actions/toolkit) - Build your own actions
- [Workflow Syntax](https://docs.github.com/en/actions/reference/workflow-syntax-for-github-actions)

---

## Your Checklist

- [x] CI/CD pipeline configured
- [x] Backend tests running
- [x] Frontend tests running
- [x] Docker build verification
- [x] Test coverage reporting
- [ ] Add deployment step (when ready)
- [ ] Configure branch protection rules
- [ ] Add status badges to README
- [ ] Set up environment secrets

**You're all set!** Your CI/CD pipeline will now automatically test every push and pull request. 🎉

