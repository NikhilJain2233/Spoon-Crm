# Spoon CRM

A full-stack CRM application for organizations that need role-aware management
of companies, departments, employees, projects, and tasks.

## Problem

Small organizations often need a central system to separate company data,
assign roles, organize employees and departments, and track project work.
Spoon CRM provides a REST API and React interface around those workflows.

## Implemented Features

- User registration and login
- Password hashing and JWT authentication
- Protected routes
- Role-based access control
- Company-specific data isolation
- Department and department-member management
- Employee and project management
- Tasks and task history
- Dashboard API endpoints

Dashboard and productivity analytics should be described as implemented only
after verification in the running UI.

## Architecture

```mermaid
flowchart LR
  Browser[React + TypeScript] --> Router[Express Routes]
  Router --> Middleware[Auth and role middleware]
  Middleware --> Controller[Controllers]
  Controller --> Service[Services]
  Service --> Prisma[Prisma ORM]
  Prisma --> PostgreSQL[(PostgreSQL)]
```

The backend is organized into routes, middleware, controllers, services,
validation modules, configuration, utilities, and a Prisma schema.

## Technology Stack

- Frontend: React, TypeScript, Vite, Tailwind CSS, React Router
- Backend: Node.js, Express.js
- Database: PostgreSQL
- ORM: Prisma
- Security: bcrypt, JWT, Zod validation

## Directory Structure

```text
backend/
  prisma/
  src/
    config/
    controllers/
    middleware/
    routes/
    services/
    validation/
    utils/
  server.js
trellofrontend/
  src/
package.json
```

## Installation

Prerequisites:

- Node.js and npm
- PostgreSQL

```bash
git clone https://github.com/NikhilJain2233/Spoon-Crm.git
cd Spoon-Crm
npm install
cd backend
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev
cd ../trellofrontend
npm install
```

## Environment Variables

Create `backend/.env` from `backend/.env.example`:

```text
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE
JWT_SECRET=a-long-random-secret
PORT=5000
```

Never commit real database credentials or JWT secrets.

## Run Locally

```bash
cd backend
npm run dev
```

In another terminal:

```bash
cd trellofrontend
npm run dev
```

## Database Schema

The Prisma schema includes Company, User, Department, DepartmentMember,
Project, ProjectMember, Task, TaskHistory, and Notification models.

## API Documentation

The repository does not currently include a verified OpenAPI or Swagger
specification. Route modules are present under `backend/src/routes`.

## Testing

Automated tests are not currently present. Add endpoint, authentication,
authorization, validation, and database integration tests before relying on
the project as a tested portfolio project.

## Known Limitations

- No automated test suite is included.
- Dashboard and productivity UI features should be treated as under development
  until verified against the running application.
- CI and deployment configuration should not be described as complete unless
  it is present and passing.

## Future Improvements

- Add API and database integration tests
- Add OpenAPI documentation
- Add a working seed and migration workflow
- Add deployment health checks and structured logging
