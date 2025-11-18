# Contact Center Dashboard

A full-stack mini contact center dashboard application built with Laravel (Backend) and React/Redux (Frontend).

## 🚀 Features

- **User Authentication**: Secure login/logout with Laravel Sanctum
- **Contact Management**: Full CRUD operations for contacts
- **Interaction Tracking**: View and manage contact interactions (calls, emails, notes)
- **Search & Filter**: Search contacts by name, email, company, or phone
- **Pagination**: Efficient data loading with paginated results
- **Redis Caching**: Optimized performance with Redis caching
- **Responsive UI**: Modern, responsive design with Tailwind CSS
- **Type Safety**: Full TypeScript support in frontend
- **Docker Support**: Complete Docker setup for easy deployment
- **CI/CD Pipeline**: GitHub Actions for automated testing and builds

## 🛠 Tech Stack

### Backend
- **Laravel 11** - PHP Framework
- **PHP 8.2+** - Programming Language
- **MySQL 8.0** - Database
- **Redis** - Caching Layer
- **Laravel Sanctum** - API Authentication
- **PHPUnit** - Testing Framework

### Frontend
- **React 19** - UI Library
- **TypeScript** - Type Safety
- **Redux Toolkit** - State Management
- **React Router v6** - Routing
- **Axios** - HTTP Client
- **Tailwind CSS** - Styling
- **Vite** - Build Tool
- **React Icons** - Icon Library

### DevOps
- **Docker & Docker Compose** - Containerization
- **Nginx** - Web Server
- **GitHub Actions** - CI/CD Pipeline

## 📋 Prerequisites

### For Local Development
- PHP 8.2 or higher
- Composer
- Node.js 18+ and npm
- MySQL 8.0
- Redis Server

### For Docker Deployment
- Docker
- Docker Compose

## 🚀 Getting Started

### Option 1: Local Development Setup

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   composer install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Update .env file with your database and Redis credentials**
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=contact_center
   DB_USERNAME=your_username
   DB_PASSWORD=your_password

   REDIS_HOST=127.0.0.1
   REDIS_PASSWORD=null
   REDIS_PORT=6379
   CACHE_DRIVER=redis
   ```

5. **Run migrations and seeders**
   ```bash
   php artisan migrate
   php artisan db:seed
   ```

6. **Start the development server**
   ```bash
   php artisan serve
   ```

   The API will be available at `http://localhost:8000`

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5173`

### Option 2: Docker Setup (Recommended for Interview Demo)

**Important**: Make sure Docker Desktop is running on Windows!

#### Running Everything (Full Stack)

1. **Create environment file**
   ```bash
   cp .env.example .env
   ```

2. **Build and start all containers**
   ```bash
   docker-compose up -d
   ```
   This starts: MySQL, Redis, Laravel Backend, Nginx, and React Frontend

3. **Run migrations and seed data (first time only)**
   ```bash
   docker-compose exec backend php artisan migrate --seed
   ```

4. **The services will be available at:**
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:8000/api`
   - MySQL: `localhost:3306`
   - Redis: `localhost:6379`

#### Running Only Specific Services

**Just Redis (for local Laravel/React development):**
```bash
docker-compose up -d redis
```

**Just Database:**
```bash
docker-compose up -d mysql
```

**Just Database + Redis:**
```bash
docker-compose up -d mysql redis
```

Then run Laravel locally: `php artisan serve` and React: `npm run dev`

#### Docker Commands You'll Need

**View running containers:**
```bash
docker-compose ps
```

**View logs (helpful for debugging):**
```bash
docker-compose logs backend
docker-compose logs frontend
docker-compose logs -f  # Follow all logs
```

**Stop all containers:**
```bash
docker-compose down
```

**Stop and remove volumes (fresh start):**
```bash
docker-compose down -v
```

**Rebuild containers after code changes:**
```bash
docker-compose up -d --build
```

## 🔑 Default Credentials

After seeding the database, use these credentials to log in:

- **Email**: `admin@example.com`
- **Password**: `password`

## 📡 API Endpoints

### Authentication
- `POST /api/register` - Register a new user
- `POST /api/login` - Login user
- `POST /api/logout` - Logout user (requires authentication)

### Contacts (all require authentication)
- `GET /api/contacts` - Get all contacts (paginated, searchable)
- `GET /api/contacts/{id}` - Get single contact with interactions
- `POST /api/contacts` - Create new contact
- `PUT /api/contacts/{id}` - Update contact
- `DELETE /api/contacts/{id}` - Delete contact

### Request/Response Examples

#### Login
**Request:**
```json
POST /api/login
{
  "email": "admin@example.com",
  "password": "password"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@example.com"
  },
  "token": "1|abc123...",
  "token_type": "Bearer"
}
```

#### Create Contact
**Request:**
```json
POST /api/contacts
Authorization: Bearer {token}
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1-555-0100",
  "company": "Tech Corp"
}
```

**Response:**
```json
{
  "message": "Contact created successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1-555-0100",
    "company": "Tech Corp",
    "created_at": "2025-11-15T...",
    "updated_at": "2025-11-15T..."
  }
}
```

## 🧪 Running Tests

### Backend Tests
```bash
cd backend
php artisan test
```

### Frontend Tests
```bash
cd frontend
npm run test
```

## 📁 Project Structure

```
contact-center-squaretalk/
├── backend/                  # Laravel Backend
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   └── Api/     # API Controllers
│   │   │   └── Requests/    # Form Requests
│   │   └── Models/          # Eloquent Models
│   ├── database/
│   │   ├── migrations/      # Database Migrations
│   │   ├── seeders/         # Database Seeders
│   │   └── factories/       # Model Factories
│   ├── routes/
│   │   └── api.php         # API Routes
│   ├── tests/
│   │   └── Feature/        # Feature Tests
│   ├── Dockerfile
│   └── docker/
│       └── nginx.conf      # Nginx Configuration
├── frontend/                # React Frontend
│   ├── src/
│   │   ├── app/            # Redux Store
│   │   ├── features/       # Redux Slices
│   │   │   ├── auth/
│   │   │   └── contacts/
│   │   ├── components/     # React Components
│   │   ├── pages/          # Page Components
│   │   └── utils/          # Utilities
│   ├── Dockerfile
│   └── nginx.conf          # Nginx Configuration
├── docker-compose.yml      # Docker Compose Configuration
└── .github/
    └── workflows/
        └── ci.yml          # CI/CD Pipeline
```

## 🔒 Security Features

- **CORS Protection**: Configured for secure cross-origin requests
- **SQL Injection Prevention**: Using Eloquent ORM with parameterized queries
- **XSS Protection**: React's built-in XSS protection
- **CSRF Protection**: Laravel's CSRF middleware
- **Password Hashing**: Bcrypt hashing for user passwords
- **Token-based Authentication**: Sanctum tokens for API security

## 🚀 Performance Optimizations

- **Redis Caching**: Contact lists cached for 60 seconds
- **Eager Loading**: Relationships loaded efficiently
- **Pagination**: Reduces database load
- **Code Splitting**: Frontend lazy loading
- **Production Build**: Optimized Vite build

## 🐛 Troubleshooting

### Port Already in Use
If you encounter port conflicts:
- Frontend: Change port in `vite.config.ts`
- Backend: Use `php artisan serve --port=8001`
- Docker: Modify ports in `docker-compose.yml`

### Database Connection Issues
- Ensure MySQL is running
- Verify credentials in `.env`
- Check if database exists: `CREATE DATABASE contact_center;`

### CORS Errors
- Ensure backend URL matches in `frontend/src/utils/axiosConfig.ts`
- Check Laravel CORS configuration

### Docker Issues
- Clear Docker cache: `docker system prune -a`
- Rebuild images: `docker-compose build --no-cache`
- Check logs: `docker-compose logs [service-name]`

## 📝 License

This project is created for educational and demonstration purposes.

## 👥 Author

Created as a technical assessment for a Senior Fullstack Developer position.

## 🙏 Acknowledgments

- Laravel Framework
- React & Redux Toolkit
- Tailwind CSS
- Docker Community

