<!-- 4113d220-a332-43fe-b6a9-1c9552f6cdab 2fe1cf4f-4e8d-44fa-9108-c263136f9e05 -->
# Contact Center Dashboard - Full Implementation Plan

## Phase 1: Project Structure Setup

Create the base folder structure:

```
contact-center-squaretalk/
├── backend/          # Laravel API
├── frontend/         # React + Vite + Redux + TypeScript
├── docker-compose.yml
└── README.md
```

## Phase 2: Backend (Laravel) Setup

### 2.1 Initialize Laravel Project

- Navigate to project root and run: `composer create-project laravel/laravel backend`
- Configure `.env` file for MySQL connection
- Install Laravel Sanctum: `composer require laravel/sanctum`
- Install Predis for Redis: `composer require predis/predis`

### 2.2 Database Setup

Create migrations:

- `contacts` table: id, name, email, phone, company, timestamps
- `interactions` table: id, contact_id (foreign), type, timestamp, note, timestamps

Commands:

```bash
php artisan make:migration create_contacts_table
php artisan make:migration create_interactions_table
```

### 2.3 Models and Relationships

Create Eloquent models:

- `Contact` model with `hasMany(Interaction::class)` relationship
- `Interaction` model with `belongsTo(Contact::class)` relationship

Commands:

```bash
php artisan make:model Contact
php artisan make:model Interaction
```

### 2.4 Seeders

Create seeders with realistic sample data:

- ContactSeeder: 20-30 contacts
- InteractionSeeder: 50-100 interactions

Commands:

```bash
php artisan make:seeder ContactSeeder
php artisan make:seeder InteractionSeeder
```

### 2.5 Form Requests

Create validation classes:

- `StoreContactRequest`: name required, email unique, phone optional
- `UpdateContactRequest`: similar rules, email unique except current

Commands:

```bash
php artisan make:request StoreContactRequest
php artisan make:request UpdateContactRequest
```

### 2.6 API Controller

Create `ContactController` with methods:

- `index()`: List all contacts with pagination (15 per page), cache for 60 seconds using Redis
- `show($id)`: Get single contact with interactions eager loaded
- `store(StoreContactRequest)`: Create new contact
- `update(UpdateContactRequest, $id)`: Update contact, clear cache
- `destroy($id)`: Delete contact, clear cache

Command:

```bash
php artisan make:controller Api/ContactController --api
```

### 2.7 API Routes

In `routes/api.php`:

```php
Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('contacts', ContactController::class);
});

Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
```

### 2.8 Authentication Setup

- Configure Sanctum in `config/sanctum.php`
- Create `AuthController` for login/register
- Add simple token-based authentication

Command:

```bash
php artisan make:controller Api/AuthController
```

### 2.9 CORS Configuration

Update `config/cors.php` to allow frontend origin (localhost:5173 for Vite)

### 2.10 Backend Tests

Create feature tests:

- `ContactApiTest`: Test all CRUD operations
- `AuthenticationTest`: Test login/register

Commands:

```bash
php artisan make:test ContactApiTest
php artisan make:test AuthenticationTest
```

## Phase 3: Frontend (React + Redux + TypeScript) Setup

### 3.1 Initialize Vite Project

From project root:

```bash
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
```

### 3.2 Install Dependencies

```bash
npm install @reduxjs/toolkit react-redux react-router-dom axios
npm install -D tailwindcss postcss autoprefixer
npm install react-icons
```

### 3.3 Configure Tailwind CSS

```bash
npx tailwindcss init -p
```

Update `tailwind.config.js` with content paths and configure `src/index.css`

### 3.4 Project Structure

Create the following structure:

```
frontend/src/
├── app/
│   └── store.ts           # Redux store configuration
├── features/
│   ├── auth/
│   │   ├── authSlice.ts   # Auth state management
│   │   └── authAPI.ts     # Auth API calls
│   └── contacts/
│       ├── contactsSlice.ts
│       ├── contactsAPI.ts
│       └── types.ts       # TypeScript interfaces
├── components/
│   ├── ContactsList.tsx
│   ├── ContactDetails.tsx
│   ├── ContactForm.tsx
│   ├── DeleteConfirmModal.tsx
│   └── Layout.tsx
├── pages/
│   ├── LoginPage.tsx
│   ├── ContactsPage.tsx
│   └── ContactDetailPage.tsx
├── utils/
│   └── axiosConfig.ts     # Axios instance with interceptors
├── App.tsx
└── main.tsx
```

### 3.5 Redux Store Setup

Configure store with:

- `authSlice`: user, token, loading, error states
- `contactsSlice`: contacts array, selectedContact, loading, error, pagination

Use `createAsyncThunk` for API calls:

- `fetchContacts`
- `fetchContactById`
- `createContact`
- `updateContact`
- `deleteContact`

### 3.6 Axios Configuration

Create axios instance with:

- Base URL: `http://localhost:8000/api`
- Request interceptor to add Bearer token
- Response interceptor for error handling

### 3.7 TypeScript Interfaces

Define types:

```typescript
interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  created_at: string;
  updated_at: string;
  interactions?: Interaction[];
}

interface Interaction {
  id: number;
  contact_id: number;
  type: 'call' | 'email' | 'note';
  timestamp: string;
  note: string;
}
```

### 3.8 Components Implementation

- **ContactsList**: Table with search/filter, pagination, action buttons (Edit, Delete, View)
- **ContactDetails**: Display contact info + interactions list
- **ContactForm**: Reusable form for Create/Edit with validation
- **DeleteConfirmModal**: Confirmation dialog before deletion
- **Layout**: Navigation header with logout

### 3.9 Routing Setup

Use React Router v6:

- `/login` - LoginPage
- `/contacts` - ContactsPage (protected)
- `/contacts/:id` - ContactDetailPage (protected)
- Redirect to `/login` if not authenticated

### 3.10 Frontend Tests

Create tests using React Testing Library and Jest:

- Component tests for ContactsList, ContactForm
- Redux slice tests for contactsSlice
- Integration tests for API calls

Commands:

```bash
npm install -D @testing-library/react @testing-library/jest-dom @testing-library/user-event vitest jsdom
```

## Phase 4: Docker Setup

### 4.1 Backend Dockerfile

Create `backend/Dockerfile`:

- Base image: `php:8.2-fpm`
- Install PHP extensions (pdo, pdo_mysql, redis)
- Copy application files
- Run composer install
- Expose port 9000

### 4.2 Frontend Dockerfile

Create `frontend/Dockerfile`:

- Base image: `node:18-alpine` for build stage
- Build production bundle
- Use `nginx:alpine` for serving
- Copy build files to nginx html directory
- Expose port 80

### 4.3 Docker Compose

Create `docker-compose.yml` with services:

- **mysql**: MySQL 8.0, volume for data persistence
- **redis**: Redis 7-alpine
- **backend**: Laravel API with volume mounts, depends on mysql and redis
- **frontend**: React app, depends on backend
- **nginx**: Reverse proxy for backend API

### 4.4 Nginx Configuration

Create `backend/docker/nginx.conf` for serving Laravel API

## Phase 5: CI/CD Pipeline

### 5.1 GitHub Actions Workflow

Create `.github/workflows/ci.yml`:

**Backend jobs:**

- Install PHP dependencies
- Run PHPUnit tests
- Check PHP code style (optional: PHP-CS-Fixer)

**Frontend jobs:**

- Install Node dependencies
- Run Vitest tests
- Build production bundle
- Run ESLint

**Docker job:**

- Build all Docker images to verify

### 5.2 Environment Variables

Add secrets to GitHub repository for sensitive data

## Phase 6: Documentation & Final Touches

### 6.1 README.md

Create comprehensive README with:

- Project description
- Technology stack
- Prerequisites
- Installation instructions (local and Docker)
- API endpoints documentation
- Running tests
- Project structure explanation

### 6.2 Environment Files

Provide `.env.example` files for both backend and frontend

### 6.3 API Documentation

Optional: Add Postman collection or use Swagger/OpenAPI

### 6.4 Code Quality

- Add ESLint and Prettier for frontend
- Use PHP-CS-Fixer for backend
- Ensure consistent code formatting

## Phase 7: Testing & Deployment

### 7.1 Local Testing

- Test all CRUD operations
- Verify authentication flow
- Check Redis caching (use Redis CLI)
- Ensure proper error handling
- Test pagination and search

### 7.2 Docker Testing

- Run `docker-compose up` and verify all services
- Test the application through Docker
- Ensure migrations and seeders run correctly

### 7.3 Final Review

- Code review for best practices
- Check all HTTP status codes
- Verify CORS settings
- Test on fresh installation

## Key Technical Decisions

**Backend:**

- Laravel 10+ with PHP 8.2
- Sanctum for SPA authentication
- Redis for caching contact list
- Eloquent ORM with eager loading
- Form Requests for validation
- API Resources for response formatting

**Frontend:**

- Vite for fast development
- Redux Toolkit with createAsyncThunk
- React Router v6 for routing
- Axios with interceptors
- Tailwind CSS for styling
- TypeScript for type safety

**DevOps:**

- Multi-stage Docker builds
- Docker Compose for orchestration
- GitHub Actions for CI/CD
- Nginx as reverse proxy

## Estimated Timeline

- Phase 1-2: Backend (6-8 hours)
- Phase 3: Frontend (6-8 hours)
- Phase 4: Docker (2-3 hours)
- Phase 5: CI/CD (1-2 hours)
- Phase 6-7: Documentation & Testing (2-3 hours)
- **Total: 17-24 hours**

### To-dos

- [x] Initialize Laravel project, install Sanctum and Predis, configure database
- [x] Create migrations for contacts and interactions tables with relationships
- [x] Create Eloquent models with relationships and seeders with sample data
- [x] Create ContactController with CRUD operations and Redis caching
- [x] Setup Laravel Sanctum authentication with login/register endpoints
- [x] Write PHPUnit feature tests for Contact API and authentication
- [x] Initialize Vite project with React, TypeScript, and install dependencies
- [x] Configure Tailwind CSS with PostCSS and customize theme
- [x] Setup Redux store with authSlice and contactsSlice using Redux Toolkit
- [x] Create axios instance with interceptors and API service layer
- [x] Build React components: ContactsList, ContactDetails, ContactForm, Modal
- [x] Setup React Router with protected routes and authentication flow
- [ ] Write Vitest tests for components and Redux slices
- [x] Create Dockerfile for Laravel and nginx configuration
- [x] Create multi-stage Dockerfile for React with nginx serving
- [x] Create docker-compose.yml with mysql, redis, backend, frontend services
- [x] Setup GitHub Actions workflow for backend tests, frontend tests, and Docker builds
- [x] Write comprehensive README with installation, API docs, and usage instructions
- [ ] Test entire application locally and via Docker, verify all features work