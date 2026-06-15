# Lead Management CRM

## Overview

Lead Management CRM is a web application built to manage sales inquiries efficiently.

Features include:

- User Authentication (JWT)
- Create Lead
- Update Lead
- Delete Lead
- Search Leads
- Dashboard Statistics
- Lead Status Tracking
- Responsive UI

---

## Tech Stack

### Frontend

- React.js
- TypeScript
- Vite
- React Bootstrap
- React Data Table
- Chart.js
- Joi Validation

### Backend

- Node.js
- Express.js
- Sequelize ORM
- PostgreSQL
- JWT Authentication

### Database

- PostgreSQL 16

---

## Installation

### Backend

cd backend

npm install

Create .env

PORT=5000

DB_HOST=localhost

DB_PORT=5432

DB_NAME=lead_crm

DB_USER=postgres

DB_PASSWORD=password

JWT_SECRET=secret123

Run:

npm run dev

---

### Frontend

cd frontend

npm install

npm run dev

---

## Login Credentials

Register a new account and login.

---

## API Base URL

http://localhost:5000/api