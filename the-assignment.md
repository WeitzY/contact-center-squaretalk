THIS IS AN ASSINGMENT I GOT FOR A JOB INTERVIEW. I NEED YOUR HELP MAKING IT.

🧪 Senior Fullstack Developer – Technical

Task (Laravel Version)
📦 Delivery: GitHub/GitLab repo link or ZIP file with instructions
🎯 Focus: Laravel (Backend) + React/Redux (Frontend) + PostgreSQL +
GitLab CI/CD

📌 Project: Mini Contact Center Dashboard
You are tasked with building a Mini Contact Center Dashboard, a simplified version of an
internal admin tool that allows agents to view and manage customer contacts.
The goal is to assess your ability to deliver a clean fullstack implementation with Laravel as the
backend, and React (with Redux) as the frontend.

✅ Requirements
🔧 Backend — Laravel (PHP 8+)

Build a RESTful API with the following endpoints:
● GET /api/contacts – List all contacts
● GET /api/contacts/{id} – Get full details for a contact (including interactions)
● POST /api/contacts – Create a new contact
● PUT /api/contacts/{id} – Update an existing contact
● DELETE /api/contacts/{id} – Delete a contact

Laravel Requirements:
● Use Eloquent models, Form Requests for validation.
● Add basic authentication (e.g. Laravel Sanctum or Passport).
● Include seeders with sample contact and interaction data.
● Apply proper HTTP status codes, error handling, and API structure (JSON API
recommended).

● Create a MySQL migration with 2 main tables:
○ contacts: id, name, email, phone, company
○ interactions: id, contact_id (FK), type, timestamp, note

🎨 Frontend — React + Redux + TypeScript
Build a simple UI with:
● A Contacts List View
○ Paginated table or card list
○ Search/filter functionality
● A Contact Details View
○ Displays all fields for a contact
○ Shows list of recent interactions
● Forms to Add/Edit/Delete contacts
● Use Redux for managing state (contacts, loading, error states, etc.)

📂 Database
● Use MySQL for storage
● Include migration files and optionally a SQL seed dump or seeders
● Relationships between contacts and interactions should be clear and testable

🛠 Extras (Bonus Points)
These are optional but highly valued:
● 🐳 Docker setup for local development (Laravel, MySQL, React)
● ⚙ Basic CI pipeline using GitLab CI or GitHub Actions to run:
○ Backend tests
○ Linter or frontend build check
● 🔒 Add Redis as a cache layer (optional, e.g. for contact list caching)
● 📦 Unit or feature tests (Laravel Feature tests or PHPUnit)
● 🧪 Frontend test (e.g. with Jest or React Testing Library)