const mongoose = require('mongoose');

const EarningsSchema = new mongoose.Schema({
  basic: { type: Number, default: 0 },
  hra: { type: Number, default: 0 },
  allowances: { type: Number, default: 0 }
}, { _id: false });

const DeductionsSchema = new mongoose.Schema({
  pf: { type: Number, default: 0 },
  esi: { type: Number, default: 0 },
  professionalTax: { type: Number, default: 0 },
  incomeTax: { type: Number, default: 0 }
}, { _id: false });

const PayslipSchema = new mongoose.Schema({
  employeeId: { type: String, required: true },
  month: { type: Number, required: true },
  year: { type: Number, required: true },
  earnings: { type: EarningsSchema, required: true },
  deductions: { type: DeductionsSchema, required: true },
  grossSalary: { type: Number, required: true },
  netSalary: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Payslip', PayslipSchema);
