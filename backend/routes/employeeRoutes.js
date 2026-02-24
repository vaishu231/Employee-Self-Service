const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const requireEmployeeRole = require('../middleware/roleMiddleware');
const employeeController = require('../controllers/employeeController');

// Protect all routes: JWT + Employee role
router.use(authMiddleware);
router.use(requireEmployeeRole);

router.get('/dashboard', employeeController.getDashboard);
router.get('/payslips', employeeController.getPayslips);
router.get('/tax-details', employeeController.getTaxDetails);
router.get('/salary-breakup', employeeController.getSalaryBreakup);

module.exports = router;
