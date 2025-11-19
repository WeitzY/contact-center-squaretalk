# Contact Center Dashboard

A mini contact center dashboard built for a technical assessment.
This project is fully containerized with Docker for easy setup. All requested requirements have been completed, including the bonus features.

[Watch Demo](https://streamable.com/jj02r1)

### Tech Stack:
- **Backend**: Laravel, PHP 8.2, MySQL, Redis
- **Frontend**: React, Redux, TypeScript, Vite, Tailwind CSS
- **DevOps**: Docker, Nginx, GitHub Actions

### How to Run with Docker:
1.  Copy `.env.example` to `.env` in the project root (no changes are needed in this new `.env` file to run the project).
2.  Copy `backend/.env.example` to `backend/.env` and `frontend/.env.example` to `frontend/.env`.
3.  Run `docker-compose up -d --build`.
4.  **First time only:** Run `docker-compose exec backend php artisan key:generate`.
5.  Run `docker-compose exec backend php artisan migrate --seed`.

- **Frontend**: `http://localhost:3000`
- **API**: `http://localhost:8000/api`

### Test Credentials
- **Email**: `admin@example.com`
- **Password**: `password`

