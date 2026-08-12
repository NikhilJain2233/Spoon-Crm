# Spoon-Crm
 A full-stack CRM application with secure authentication, role-based access, department and task management, and productivity dashboards. Built using React, TypeScript, Node.js, Express, Prisma, and PostgreSQL.



A modern, enterprise-grade CRM (Customer Relationship Management) platform built with the MERN ecosystem, Prisma ORM, and PostgreSQL, designed to help organizations efficiently manage employees, departments, projects, and team productivity.

Table of Contents
Overview
Features
Tech Stack
Project Architecture
Folder Structure
Database Design
Authentication & Authorization
Backend Modules
Frontend Modules
API Structure
Installation
Environment Variables
Running the Project
Current Progress
Upcoming Features
Future Enhancements
Screenshots
Contributors
License
Overview

CRM Project is a full-stack enterprise application inspired by modern SaaS products such as ClickUp, Monday.com, Linear, and Notion.

The goal of this project is to provide organizations with a centralized platform for managing:

Employees
Departments
Projects
Tasks
Productivity
Team Analytics

The project follows clean architecture principles with a scalable backend and a reusable React component architecture.

Features
Authentication
User Registration
User Login
Secure Password Hashing (bcrypt)
JWT Authentication
Protected Routes
Role-Based Access Control
Company Isolation (Multi-Tenant)
Company Management
Register Company
Company-specific Data Isolation
Every employee belongs to a single company
Department Management
Create Department
Get All Departments
Get Department By ID
Update Department
Delete Department
Employee Management
Create Employee
Get All Employees
Get Employee Details
Update Employee
Delete Employee
Department Assignment
Manager Assignment
Password Encryption
Transaction-based Database Operations
Dashboard

(Currently under development)

Productivity Analytics
Employee Statistics
Department Statistics
Charts
Team Performance
Quick Insights
Upcoming Features
Project Management
Task Management
Team Collaboration
Notifications
Reports
Calendar
Attendance
AI Insights
Tech Stack
Frontend
React
TypeScript
Vite
Tailwind CSS
React Router
Recharts
Backend
Node.js
Express.js
Prisma ORM
PostgreSQL (Supabase)
JWT
bcrypt
Zod
Development Tools
Git
GitHub
Postman
VS Code
Prisma Studio
Project Architecture

The backend follows a layered architecture.

Client
   │
   ▼
Routes
   │
   ▼
Controllers
   │
   ▼
Services
   │
   ▼
Prisma ORM
   │
   ▼
PostgreSQL
Responsibilities
Routes
API endpoints
Middleware
Controllers
Receive Request
Validate Input
Call Service
Return Response
Services

Contains all business logic.

Examples:

Employee creation
Department assignment
Database transactions
Validation
Permission checks
Prisma

Responsible for database communication.

Frontend Architecture
Dashboard Layout
      │
      ├── Sidebar
      ├── Navbar
      └── Outlet
               │
               ├── Dashboard
               ├── Departments
               ├── Employees
               ├── Projects
               └── Tasks

The frontend uses reusable React components to minimize duplication and improve maintainability.

Folder Structure
backend/
│
├── prisma/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── validation/
│   ├── utils/
│   └── app.js
│
└── server.js


frontend/
│
├── src/
│
├── components/
│     ├── dashboard/
│     ├── layout/
│     └── ui/
│
├── pages/
│
├── layouts/
│
├── routes/
│
├── assets/
│
├── App.tsx
└── main.tsx
Database Design
Main Models
Company

User

Department

DepartmentMember

Project

ProjectMember

Task

Notification
Relationships
Company
   │
   ├──────── Departments
   │
   ├──────── Employees
   │
   └──────── Projects


Employees
        │
        ▼
DepartmentMember
        ▲
Departments

Employee–Department follows a Many-to-Many relationship using the DepartmentMember junction table.

Authentication & Authorization

Authentication uses JWT Tokens.

Workflow:

Register
     │
     ▼
Login
     │
     ▼
JWT Generated
     │
     ▼
Protected APIs

Supported Roles:

ADMIN

MANAGER

EMPLOYEE

Role middleware ensures only authorized users can access sensitive endpoints.

API Structure
Authentication
POST /api/auth/register

POST /api/auth/login
Departments
POST    /api/departments

GET     /api/departments

GET     /api/departments/:id

PUT     /api/departments/:id

DELETE  /api/departments/:id
Employees
POST    /api/employees

GET     /api/employees

GET     /api/employees/:id

PUT     /api/employees/:id

DELETE  /api/employees/:id
Database Transactions

Complex operations use Prisma transactions.

Example:

Create Employee

↓

Create User

↓

Assign Department

↓

Commit Transaction

If any step fails, the transaction is rolled back to maintain data consistency.

Validation

All incoming requests are validated using Zod.

Example validations include:

Email format
Password length
Required fields
Enum validation
Optional updates
Security

Implemented security measures include:

Password hashing with bcrypt
JWT authentication
Company-level data isolation
Role-based authorization
Input validation
Protected API routes
ok 
