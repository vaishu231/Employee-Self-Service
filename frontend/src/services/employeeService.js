import axios from 'axios'

const API_BASE = 'http://localhost:5000'  // points to backend

export const login = (email) => axios.post(`${API_BASE}/api/auth/login`, { email })
export const getDashboard = (token) => axios.get(`${API_BASE}/api/employee/dashboard`, { headers: { Authorization: `Bearer ${token}` } })
export const getPayslips = (token) => axios.get(`${API_BASE}/api/employee/payslips`, { headers: { Authorization: `Bearer ${token}` } })
export const getTaxDetails = (token) => axios.get(`${API_BASE}/api/employee/tax-details`, { headers: { Authorization: `Bearer ${token}` } })
export const getSalaryBreakup = (token) => axios.get(`${API_BASE}/api/employee/salary-breakup`, { headers: { Authorization: `Bearer ${token}` } })
