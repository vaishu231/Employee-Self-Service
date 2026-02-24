// Ensure user has employee role
module.exports = function requireEmployeeRole(req, res, next) {
  if (!req.user) return res.status(401).json({ message: 'User not authenticated' });
  if (req.user.role !== 'employee') return res.status(403).json({ message: 'Forbidden: Employee access only' });
  next();
};
