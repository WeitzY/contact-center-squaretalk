# Testing Guide - Contact Center Dashboard

This guide explains how both frontend and backend tests work in this project.

## Table of Contents
- [Frontend Testing](#frontend-testing)
- [Backend Testing](#backend-testing)
- [Running Tests](#running-tests)
- [Understanding Test Results](#understanding-test-results)

---

## Frontend Testing

### Overview
The frontend uses **Vitest** (a Vite-native testing framework) with **React Testing Library** for component testing.

### Testing Stack
- **Vitest**: Fast unit test framework optimized for Vite
- **React Testing Library**: Tests React components by simulating user interactions
- **@testing-library/user-event**: Simulates real user interactions
- **@testing-library/jest-dom**: Provides custom matchers for DOM assertions
- **jsdom**: Simulates a browser environment in Node.js

### Project Structure
```
frontend/
├── src/
│   ├── test/
│   │   ├── setup.ts            # Global test setup
│   │   └── test-utils.tsx      # Custom render helpers
│   └── components/
│       └── __tests__/          # Component tests
│           ├── ContactForm.test.tsx
│           ├── ContactDetails.test.tsx
│           └── PaginationControls.test.tsx
├── vite.config.ts              # Vitest configuration
└── package.json                # Test scripts
```

### Configuration Files

#### 1. `vite.config.ts`
```typescript
test: {
  globals: true,              // Enable global test APIs (describe, it, expect)
  environment: 'jsdom',       // Simulates browser DOM
  setupFiles: './src/test/setup.ts',  // Runs before each test file
  css: true,                  // Enable CSS processing in tests
  coverage: {                 // Code coverage settings
    provider: 'v8',
    reporter: ['text', 'json', 'html'],
  }
}
```

#### 2. `src/test/setup.ts`
Sets up the test environment:
- Extends Vitest's `expect` with jest-dom matchers (like `.toBeInTheDocument()`)
- Cleans up after each test to prevent memory leaks
- Mocks browser APIs like `window.matchMedia`

#### 3. `src/test/test-utils.tsx`
Provides a custom `render` function that wraps components with:
- **Redux Provider**: For state management
- **BrowserRouter**: For routing
- **ThemeProvider**: For theme context

This ensures components have access to all required contexts during testing.

### How Frontend Tests Work

#### Example 1: Testing Component Rendering
```typescript
import { render, screen } from '../../test/test-utils';
import ContactDetails from '../ContactDetails';

it('renders contact name', () => {
  const contact = { name: 'John Doe', email: 'john@example.com', ... };
  render(<ContactDetails contact={contact} />);
  
  // Queries the DOM for the text
  expect(screen.getByText('John Doe')).toBeInTheDocument();
});
```

**What happens:**
1. `render()` mounts the component in a simulated DOM
2. `screen.getByText()` searches for text content
3. `.toBeInTheDocument()` asserts the element exists

#### Example 2: Testing User Interactions
```typescript
import userEvent from '@testing-library/user-event';

it('calls onPageChange when clicking next button', async () => {
  const user = userEvent.setup();
  const onPageChange = vi.fn();  // Mock function
  
  render(<PaginationControls onPageChange={onPageChange} currentPage={1} />);
  
  const nextButton = screen.getByTitle('Next page');
  await user.click(nextButton);
  
  expect(onPageChange).toHaveBeenCalledWith(2);
});
```

**What happens:**
1. `userEvent.setup()` creates a user simulation
2. `vi.fn()` creates a spy function to track calls
3. `user.click()` simulates a real click event
4. Assertion verifies the function was called with correct arguments

#### Example 3: Testing Form Validation
```typescript
it('shows validation error when submitting without email', async () => {
  const user = userEvent.setup();
  render(<ContactForm isOpen={true} onSubmit={vi.fn()} onClose={vi.fn()} />);
  
  const nameInput = screen.getByLabelText(/Name/);
  await user.type(nameInput, 'John Doe');
  
  const submitButton = screen.getByRole('button', { name: /Create/i });
  await user.click(submitButton);
  
  await waitFor(() => {
    expect(screen.getByText(/Email is required/i)).toBeInTheDocument();
  });
});
```

**What happens:**
1. User types into the name field
2. Submits the form without filling email
3. `waitFor()` waits for async validation to complete
4. Asserts the error message appears

### Key Testing Principles

1. **Test User Behavior, Not Implementation**
   - ✅ `screen.getByRole('button', { name: 'Submit' })`
   - ❌ Testing internal state or implementation details

2. **Query Priority**
   - `getByRole`: Best for accessibility
   - `getByLabelText`: Good for form inputs
   - `getByText`: Good for content
   - `getByTestId`: Last resort

3. **Async Operations**
   - Use `waitFor()` for async state changes
   - Use `await` with `user` interactions
   - Use `findBy` queries that wait automatically

---

## Backend Testing

### Overview
The backend uses **PHPUnit** with **Laravel's testing utilities** for feature and unit testing.

### Testing Stack
- **PHPUnit**: PHP testing framework
- **Laravel Testing**: Helper methods and database features
- **RefreshDatabase**: Resets database between tests
- **Faker**: Generates realistic test data
- **Factories**: Creates model instances for testing

### Project Structure
```
backend/
├── tests/
│   ├── Feature/
│   │   ├── AuthenticationTest.php
│   │   └── ContactApiTest.php
│   ├── Unit/
│   │   └── ExampleTest.php
│   └── TestCase.php              # Base test class
├── database/
│   └── factories/
│       ├── ContactFactory.php    # Creates fake contacts
│       └── UserFactory.php       # Creates fake users
└── phpunit.xml                   # PHPUnit configuration
```

### How Backend Tests Work

#### Example 1: Feature Test - API Endpoint
```php
public function test_can_get_contacts_list(): void
{
    // Arrange: Create test data
    Contact::factory()->count(5)->create();

    // Act: Make HTTP request
    $response = $this->withHeaders([
        'Authorization' => 'Bearer ' . $this->token,
        'Accept' => 'application/json',
    ])->get('/api/contacts');

    // Assert: Verify response
    $response->assertStatus(200)
             ->assertJsonStructure([
                 'data' => [
                     '*' => ['id', 'name', 'email', 'phone', 'company']
                 ]
             ]);
}
```

**What happens:**
1. **Arrange**: `factory()->count(5)->create()` inserts 5 contacts into test database
2. **Act**: Makes GET request to `/api/contacts` with authentication
3. **Assert**: Verifies HTTP status is 200 and JSON has correct structure

#### Example 2: Testing Validation
```php
public function test_cannot_create_contact_without_required_fields(): void
{
    $response = $this->withHeaders([
        'Authorization' => 'Bearer ' . $this->token,
        'Accept' => 'application/json',
    ])->postJson('/api/contacts', []);

    $response->assertStatus(422)  // Unprocessable Entity
             ->assertJsonValidationErrors(['name', 'email']);
}
```

**What happens:**
1. Sends empty POST request
2. Laravel validation fails
3. Asserts HTTP 422 status and specific validation errors

#### Example 3: Testing Database Changes
```php
public function test_can_delete_contact(): void
{
    $contact = Contact::factory()->create();

    $response = $this->withHeaders([
        'Authorization' => 'Bearer ' . $this->token,
    ])->delete('/api/contacts/' . $contact->id);

    $response->assertStatus(200);
    
    // Verify contact was actually deleted from database
    $this->assertDatabaseMissing('contacts', ['id' => $contact->id]);
}
```

**What happens:**
1. Creates a contact in test database
2. Sends DELETE request
3. Asserts successful response
4. Verifies contact no longer exists in database

### Key Laravel Testing Features

#### 1. **RefreshDatabase Trait**
```php
use RefreshDatabase;
```
- Automatically migrates test database before each test
- Rolls back changes after each test
- Ensures test isolation

#### 2. **Factories**
```php
Contact::factory()->count(5)->create();
Contact::factory()->make();  // Creates instance without saving
```
- Generates fake but realistic data
- Defined in `database/factories/ContactFactory.php`

#### 3. **Authentication in Tests**
```php
protected function setUp(): void
{
    parent::setUp();
    $this->user = User::factory()->create();
    $this->token = $this->user->createToken('test-token')->plainTextToken;
}
```
- Creates test user and token in setUp
- Used for authenticated API requests

#### 4. **Database Assertions**
```php
$this->assertDatabaseHas('contacts', ['email' => 'test@example.com']);
$this->assertDatabaseMissing('contacts', ['id' => 999]);
```
- Verifies data exists/doesn't exist in database

---

## Running Tests

### Frontend Tests

```bash
cd frontend

# Install dependencies (first time only)
npm install

# Run tests in watch mode (re-runs on file changes)
npm run test

# Run tests once (useful for CI/CD)
npm run test -- --run

# Run tests with UI interface
npm run test:ui

# Run tests with coverage report
npm run test:coverage

# Run specific test file
npm run test ContactForm.test.tsx

# Run tests matching a pattern
npm run test -- --grep "pagination"
```

### Backend Tests

```bash
cd backend

# Install dependencies (first time only)
composer install

# Run all tests
php artisan test

# Run with detailed output
php artisan test --verbose

# Run specific test file
php artisan test tests/Feature/ContactApiTest.php

# Run specific test method
php artisan test --filter test_can_create_contact

# Run tests with coverage (requires Xdebug)
php artisan test --coverage

# Run parallel tests (faster)
php artisan test --parallel
```

---

## Understanding Test Results

### Frontend Test Output

```
✓ src/components/__tests__/ContactForm.test.tsx (15)
  ✓ ContactForm (15)
    ✓ renders "Add New Contact" title
    ✓ validates required fields
    ✓ submits form with valid data
    
Test Files  3 passed (3)
     Tests  42 passed (42)
  Start at  10:30:15
  Duration  2.34s
```

- **Green ✓**: Test passed
- **Red ✗**: Test failed
- **Duration**: Time taken to run tests

### Backend Test Output

```
PASS  Tests\Feature\ContactApiTest
✓ can get contacts list
✓ can create contact
✓ can update contact
✓ can delete contact

Tests:    8 passed (47 assertions)
Duration: 1.23s
```

- **PASS/FAIL**: Test result
- **Assertions**: Number of individual checks

### Coverage Report

After running `npm run test:coverage`:

```
File                    | % Stmts | % Branch | % Funcs | % Lines
------------------------|---------|----------|---------|--------
ContactForm.tsx         | 95.45   | 87.50    | 100.00  | 95.12
ContactDetails.tsx      | 92.31   | 83.33    | 100.00  | 91.67
PaginationControls.tsx  | 100.00  | 100.00   | 100.00  | 100.00
```

- **% Stmts**: Percentage of statements executed
- **% Branch**: Percentage of conditional branches tested
- **% Funcs**: Percentage of functions called
- **% Lines**: Percentage of lines executed

---

## Best Practices

### Frontend

1. **Write tests that resemble how users interact with your app**
2. **Test behavior, not implementation**
3. **Use semantic queries** (getByRole, getByLabelText)
4. **Avoid testing library internals** (React state, Redux internals)
5. **Mock external dependencies** (API calls, timers)

### Backend

1. **Test one thing per test method**
2. **Use descriptive test names** (test_can_create_contact_with_valid_data)
3. **Follow AAA pattern**: Arrange, Act, Assert
4. **Test edge cases and error conditions**
5. **Keep tests independent** (don't rely on test order)

---

## Troubleshooting

### Frontend

**Problem**: Tests timeout
```bash
# Increase timeout in vite.config.ts
test: {
  testTimeout: 10000  // 10 seconds
}
```

**Problem**: DOM element not found
```typescript
// Use findBy for async elements
const element = await screen.findByText('Loading...');

// Use waitFor for complex conditions
await waitFor(() => {
  expect(screen.getByText('Success')).toBeInTheDocument();
});
```

### Backend

**Problem**: Database connection error
```bash
# Ensure test database is configured in phpunit.xml
<env name="DB_CONNECTION" value="mysql"/>
<env name="DB_DATABASE" value="test_db"/>

# Run migrations
php artisan migrate --env=testing
```

**Problem**: Tests fail due to dependencies
```bash
# Clear cache
php artisan config:clear
php artisan cache:clear

# Reinstall dependencies
composer install --no-scripts
```

---

## Additional Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Laravel Testing](https://laravel.com/docs/testing)
- [PHPUnit Documentation](https://phpunit.de/)

