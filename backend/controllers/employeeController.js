const Payslip = require('../models/Payslip');
const SalaryStructure = require('../models/SalaryStructure');

// GET /api/employee/dashboard
exports.getDashboard = async (req, res) => {
  try {
    const employeeId = req.user.id;
    const payslipCount = await Payslip.countDocuments({ employeeId });
    const latestPayslip = await Payslip.findOne({ employeeId }).sort({ year: -1, month: -1 });
    return res.json({ payslipCount, latestPayslip });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/employee/payslips
exports.getPayslips = async (req, res) => {
  try {
    const employeeId = req.user.id;
    const payslips = await Payslip.find({ employeeId }).sort({ year: -1, month: -1 });
    return res.json({ payslips });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/employee/tax-details
exports.getTaxDetails = async (req, res) => {
  try {
    const employeeId = req.user.id;
    // For simplicity, derive tax-summary from latest payslip & salary structure
    const latestPayslip = await Payslip.findOne({ employeeId }).sort({ year: -1, month: -1 });
    const salaryStructure = await SalaryStructure.findOne({ employeeId });

    const taxDetails = {
      taxRegime: 'New',
      totalTaxableIncome: salaryStructure ? salaryStructure.grossSalary * 12 : (latestPayslip ? latestPayslip.grossSalary * 12 : 0),
      totalTaxDeducted: latestPayslip ? latestPayslip.deductions.incomeTax : 0,
      investments: [
        { name: 'Section 80C', amount: 150000 },
        { name: 'Health Insurance', amount: 25000 }
      ]
    };

    return res.json({ taxDetails });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/employee/salary-breakup
exports.getSalaryBreakup = async (req, res) => {
  try {
    const employeeId = req.user.id;
    const salaryStructure = await SalaryStructure.findOne({ employeeId });
    if (!salaryStructure) return res.status(404).json({ message: 'Salary structure not found' });
    return res.json({ salaryStructure });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};
