/*
  Seed script to populate sample payslips and salary structure for a sample employee.
  Run: npm run seed
*/
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Payslip = require('./models/Payslip');
const SalaryStructure = require('./models/SalaryStructure');

dotenv.config();

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to DB for seeding');

  const employeeId = process.env.SAMPLE_EMPLOYEE_ID || '648b8f27f0a8b000dca1a001';

  // Clear existing for dev
  await Payslip.deleteMany({ employeeId });
  await SalaryStructure.deleteMany({ employeeId });

  // Create salary structure
  const salary = new SalaryStructure({
    employeeId,
    earnings: { basic: 40000, hra: 16000, allowances: 8000 },
    deductions: { pf: 4800, esi: 0, professionalTax: 200, incomeTax: 5000 },
    grossSalary: 64000,
    netSalary: 538*100 // sample fallback in cents inadvertently; correct below
  });
  // Fix netSalary real
  salary.netSalary = salary.grossSalary - (salary.deductions.pf + salary.deductions.esi + salary.deductions.professionalTax + salary.deductions.incomeTax);
  await salary.save();

  // Create few payslips
  const samplePayslips = [
    { month: 1, year: 2026 },
    { month: 12, year: 2025 },
    { month: 11, year: 2025 }
  ];

  for (let s of samplePayslips) {
    const p = new Payslip({
      employeeId,
      month: s.month,
      year: s.year,
      earnings: { basic: 40000, hra: 16000, allowances: 8000 },
      deductions: { pf: 4800, esi: 0, professionalTax: 200, incomeTax: 5000 },
      grossSalary: 64000,
    });
    p.netSalary = p.grossSalary - (p.deductions.pf + p.deductions.esi + p.deductions.professionalTax + p.deductions.incomeTax);
    await p.save();
  }

  console.log('Seeding complete');
  mongoose.disconnect();
}

seed().catch(err => {
  console.error(err);
  mongoose.disconnect();
});
