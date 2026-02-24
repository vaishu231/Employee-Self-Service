
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";

console.log("👉 Server file started");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect DB
connectDB();

// Test route
app.get("/", (req, res) => {
  res.send("Payroll Backend Running");
});

// Dummy login route for local testing
app.post("/api/auth/login", (req, res) => {
  const { email } = req.body;
  res.status(200).json({
    token: "sample-token",
    name: "Vaishu M",
    email,
  });
});

// Dummy dashboard route for testing
app.get("/api/employee/dashboard", (req, res) => {
  res.json({
    payslipCount: 2,
    latestPayslip: {
      month: "Jan",
      year: 2026,
      netSalary: 60000
    }
  });
});

// Optional: other dummy routes
app.get("/api/employee/payslips", (req, res) => {
  // Return as { payslips: [...] } to match frontend contract
  const payslips = [
    {
      employeeId: 'sample-employee',
      month: 1,
      year: 2026,
      earnings: { basic: 40000, hra: 16000, allowances: 8000 },
      deductions: { pf: 4800, esi: 0, professionalTax: 200, incomeTax: 5000 },
      grossSalary: 64000,
      netSalary: 60000
    }
  ];
  res.json({ payslips });
});
app.get("/api/employee/tax-details", (req, res) => {
  const taxDetails = {
    taxRegime: 'New',
    totalTaxableIncome: 64000 * 12,
    totalTaxDeducted: 5000,
    investments: [
      { name: 'Section 80C', amount: 150000 },
      { name: 'Health Insurance', amount: 25000 }
    ]
  };
  res.json({ taxDetails });
});
app.get("/api/employee/salary-breakup", (req, res) => {
  const salaryStructure = {
    earnings: { basic: 40000, hra: 16000, allowances: 8000 },
    deductions: { pf: 4800, esi: 0, professionalTax: 200, incomeTax: 5000 },
    grossSalary: 64000,
    netSalary: 60000
  };
  res.json({ salaryStructure });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use. Please stop the process using it or set a different PORT in backend/.env`);
    process.exit(1);
  } else {
    console.error('Server error:', err);
    process.exit(1);
  }
});
