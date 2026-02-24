# Payroll Management System — Module 11 (Employee Self-Service)

## Project Overview ✅
A full-stack, production-ready implementation of **Module 11: Employee Self-Service (ESS)** inspired by Zoho Payroll. This module focuses exclusively on read-only, employee-facing payroll features: payslip access, tax details view, and salary breakup.

## Module 11 Description (Employee Self-Service) 💡
Employees can securely view and download their payslips, view tax details (read-only), and inspect salary breakup (earnings & deductions). No payroll processing, salary calculations, or admin features are included.

## Features Implemented ✅
- Secure JWT-protected API endpoints (Employee-only role)
- Payslip listing and PDF download
- Tax details view (read-only)
- Salary breakup view (earnings & deductions)
- Responsive React + Tailwind frontend
- Protected routing and token-based API access

## Tech Stack 🔧
- Frontend: React (Vite), JavaScript (ES6+), Tailwind CSS, React Router DOM, Axios, jsPDF
- Backend: Node.js, Express.js
- Database: MongoDB (Mongoose)
- Authentication: JWT-based (minimal test login included for local testing)

## Folder Structure 📁
/payroll-management-system

- frontend/
  - src/
    - pages/
      - Dashboard.jsx
      - Payslips.jsx
      - TaxDetails.jsx
      - SalaryBreakup.jsx
      - Unauthorized.jsx
    - components/
      - Navbar.jsx
      - PayslipCard.jsx
      - SalaryTable.jsx
      - ProtectedRoute.jsx
    - context/
      - AuthContext.jsx
    - services/
      - employeeService.js
    - App.jsx
    - main.jsx
  - tailwind.config.js
  - postcss.config.cjs
  - index.html
  - package.json

- backend/
  - routes/
    - employeeRoutes.js
  - controllers/
    - employeeController.js
  - middleware/
    - authMiddleware.js
    - roleMiddleware.js
  - models/
    - Payslip.js
    - SalaryStructure.js
  - server.js
  - seed.js (sample data loader)
  - package.json
  - .env

## How to run (frontend) ▶️
1. cd frontend
2. npm install
3. npm run dev

Frontend runs at http://localhost:5173 by default (Vite).

## How to run (backend) ▶️
1. cd backend
2. npm install
3. Ensure MongoDB is running locally or update `MONGO_URI` in `.env`
4. npm run seed (optional) to load sample data
5. npm start

Backend runs at http://localhost:5000 by default.

## Sample Employee Role Credentials (for local testing) 🧪
- Login endpoint (dev only): POST /api/auth/login
  - body: { "email": "employee@example.com" }
  - Response: { token }

The sample token encodes an employee role and ID used to fetch only that employee's data.

## Module Completion Note ✅
This repository contains a complete, production-oriented Module 11 (Employee Self-Service) implementation. It includes secure, role-based API endpoints, a responsive React frontend, PDF download for payslips, and sample data seeding for local testing.

---
For details on each file, comments are included inline in the source files.
