# Employee Salary Management System

A full-stack CRUD application to manage employee records — name, experience,
education, and predicted salary — built with **PostgreSQL**, **Node.js /
Express.js**, and **React**.

## Features

- Create, Read, and Delete employee records
- RESTful API built with Express.js and the `pg` library
- PostgreSQL database with a structured `employees` table
- React frontend with Axios for API integration
- Interactive UI to add, view, and delete employees

## Tech Stack

| Layer     | Technology              |
|-----------|--------------------------|
| Database  | PostgreSQL               |
| Backend   | Node.js, Express.js, pg  |
| Frontend  | React, Axios             |

## Project Structure

```
project/
├── backend/
│   ├── db/
│   │   └── index.js          # PostgreSQL connection pool
│   ├── routes/
│   │   └── employeeRoutes.js # CRUD API routes
│   ├── server.js             # Express app entry point
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/api.js          # Axios API calls
│   │   ├── components/
│   │   │   ├── EmployeeForm.js
│   │   │   └── EmployeeList.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
├── database/
│   └── schema.sql            # Table schema
└── README.md
```

## Setup Instructions

### 1. Database

Create a PostgreSQL database and run the schema:

```bash
createdb employee_salary_db
psql -d employee_salary_db -f database/schema.sql
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env   # then fill in your DB credentials
npm start
```

The API runs at `http://localhost:5000`.

### 3. Frontend

```bash
cd frontend
npm install
npm start
```

The app runs at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint             | Description            |
|--------|-----------------------|-------------------------|
| GET    | `/api/employees`      | Get all employees       |
| GET    | `/api/employees/:id`  | Get a single employee   |
| POST   | `/api/employees`      | Add a new employee      |
| DELETE | `/api/employees/:id`  | Delete an employee      |

## Sample Request Body (POST)

```json
{
  "name": "John Doe",
  "experience": 3.5,
  "education": "B.Tech",
  "predicted_salary": 55000.00
}
```

## What This Project Demonstrates

- Relational database design and connectivity
- RESTful API development with Express and PostgreSQL
- CRUD operations (Create, Read, Delete)
- Frontend-backend integration using Axios
- Building an interactive, functional React UI
