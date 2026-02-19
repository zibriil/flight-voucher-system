# Flight Voucher System

A full-stack web application for airline crew members to assign three unique random seats to voucher winners. Built with React (frontend) and Laravel (backend) using SQLite as the database.

This project consists of:

- Backend: Laravel 12 (REST API)
- Frontend: React (Vite + TailwindCSS)
- Database: SQLite
- Optional: Docker environment

---

## Tech Stack

Backend:

- PHP 8.4
- Laravel 12
- SQLite

Frontend:

- Node.js 20+
- React
- Vite
- TailwindCSS
- Axios

Environment:

- Docker (optional)

## 1. Prerequisites

Make sure the following tools are installed on your machine:

- PHP 8.4 or higher
- Composer
- Node.js (v20 or higher recommended)
- NPM
- SQLite
- Git
- Docker & Docker Compose (optional)

Verify installation:

```bash
php -v
composer -v
node -v
npm -v
```

## 2. Installation Guide

### Clone the Repository

```
git clone <repository-url>
cd <project-folder>
```

### Install backend and frontend dependencies:

From the project root directory:
```
cd backend
composer install

cd ../frontend
npm install
```

## 3. Environment Configuration

**Backend `.env`**
```
cp .env.example .env
```

Update `.env` database configuration:

**Using Docker**
```
DB_CONNECTION=sqlite
DB_DATABASE=/var/www/database/vouchers.db
```
**Using Local Machine**
```
DB_CONNECTION=sqlite
DB_DATABASE=database/vouchers.db
```

**Frontend `.env`**

Create `.env` file in frontend root directory:
```
VITE_API_URL=http://localhost:8000/api
```
> Ensure CORS is configured in Laravel to allow this origin (http://localhost:5173)

Create SQLite database file:
```
cd backend
# macOS / Linux
touch database/vouchers.db

# Windows (PowerShell)
New-Item database/vouchers.db
```

Generate application key:
```
php artisan key:generate
```

## 4. Run Database Migrations

```
php artisan migrate
```
Optional (fresh migration):
```
php artisan migrate:fresh
```

## 5. Running the Application

### Start Backend

```
cd backend
php artisan serve
```

Backend will run at:
```
http://localhost:8000
```

### Start Frontend
Open a new terminal:
```
cd frontend
npm run dev
```

Frontend will run at:
```
http://localhost:5173
```

## 6. Running Tests
From backend directory:
```
php artisan test
```
Tests cover:
* Successful voucher generation
* Duplicate voucher prevention
* Check endpoint validation
* Input validation errors


## 7. API Endpoints

### POST /api/generate

Request:
```
{
  "name": "Sarah",
  "id": "98123",
  "flightNumber": "GA102",
  "date": "2025-07-12",
  "aircraft": "Airbus 320"
}
```

Response (201):
```
{
  "success": true,
  "seats": ["3B", "7C", "14D"]
}
```

If duplicate exists:
```
{
  "success": false,
  "message": "Voucher already exists for this flight and date."
}
```

### POST /api/check
Request:
```
{
  "flightNumber": "GA102",
  "date": "2025-07-12"
}
```

Response:
```
{
  "exists": true
}
```

## 8. Docker Setup (Optional)

### Build & Start Containers
From project root:
```
docker compose up -d --build
```

### Stop containers:
```
docker compose down
```

### Run Backend Setup Inside Container
```
docker compose exec app composer install
docker compose exec app php artisan key:generate
docker compose exec app php artisan migrate
```

### Access services:

**Backend:**
```
http://localhost:8000
```

**Frontend:**
```
http://localhost:5173
```

## 9. Project Structure
```
flight-voucher-system/
│
├── backend/      → Laravel API
├── frontend/     → React application
├── docker/       → Docker configuration
├── docker-compose.yml
└── README.md
```

---

## Architecture Notes

* Seat generation handled via service class.
* Unique constraint prevents duplicate vouchers per flight/date.
* Feature tests validate business logic.
* Docker uses Nginx + PHP-FPM separation.
* CORS configured for frontend origin (http://localhost:5173)

## Assumption

* One voucher per flight and date.
* Each request generates 3 unique seats.
* SQLite used for portability and simplicity.
