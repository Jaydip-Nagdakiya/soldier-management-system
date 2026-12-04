# Soldier Management System

A web application for managing soldier-side operations of an army management system. The project was originally built in PHP; this version is the **Soldier Module** rebuilt with **React** and **Express.js**.

## Features

- **Authentication**: secure soldier login/logout using session-based auth and bcrypt password hashing
- **Profile**: view soldier details (rank, blood group, date of joining, etc.)
- **Leave Applications**: apply for leave and track the status
- **Missions**: view assigned missions
- **Postings**: view posting details
- **Notices**: view notices published by the administration
- **Account status check**: deactivated accounts cannot log in

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React (Vite)                        |
| Backend  | Node.js, Express.js                 |
| Database | MySQL                               |
| Auth     | express-session, bcrypt             |

## Project Structure

```
soldier-management-system/
├── frontend/
│   └── soldier-management/     # React app
├── backend/
│   └── soldier-api/            # Express REST APIs
├── database/
│   └── soldier_db.sql          # Database structure + demo data
├── .gitignore
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- MySQL (via XAMPP, MySQL Server, etc.)
- Git

## Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/Jaydip-Nagdakiya/soldier-management-system
cd soldier-management-system
```

### 2. Set up the database

Create the database and import the SQL file.

**Using phpMyAdmin:**
1. Create a new database named `soldier_db`
2. Open the **Import** tab, choose `database/soldier_db.sql`, and click **Go**

**Using the command line:**

```bash
mysql -u root -p -e "CREATE DATABASE soldier_db;"
mysql -u root -p soldier_db < database/soldier_db.sql
```

### 3. Set up the backend

```bash
cd backend/soldier-api
npm install
```

Create a `.env` file from the example:

```bash
# Windows
copy .env.example .env

# Mac / Linux
cp .env.example .env
```

Update the values in `.env`:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=soldier_db
SESSION_SECRET=your_session_secret_here
NODE_ENV=development
DB_PORT=3306
```

Start the server:

```bash
npm start
```

The API runs at `http://localhost:3000`.

### 4. Set up the frontend

Open a new terminal:

```bash
cd frontend/soldier-management
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Demo Login

Use these credentials to try the application:

| Field    | Value              |
|----------|--------------------|
| Email    | `demo@example.com` |
| Password | `demo123`          |

> The database contains only dummy data for demonstration. No real soldier information is included.

## API Overview

| Route prefix    | Description                  |
|-----------------|------------------------------|
| `/api/auth`     | Login, logout, session check |
| `/api/soldier`  | Soldier profile              |
| `/api/leave`    | Leave applications           |
| `/api/mission`  | Missions                     |
| `/api/posting`  | Postings                     |
| `/api/notice`   | Notices                      |

> Route names may differ slightly; check the `routes` folder in `backend/soldier-api` for the exact endpoints.

## Screenshots

Add your screenshots here, for example:

```markdown
![Login Page](screenshots/login.png)
```

## Notes

- Make sure MySQL is running before starting the backend.
- Never commit your real `.env` file. Only `.env.example` is tracked in Git.
- The backend CORS configuration allows `http://localhost:5173` with credentials enabled for session cookies.

## Author

**Jaydip Nagdakiya**
GitHub: [@Jaydip-Nagdakiya](https://github.com/Jaydip-Nagdakiya) 