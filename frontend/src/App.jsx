import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Payslips from './pages/Payslips'
import TaxDetails from './pages/TaxDetails'
import SalaryBreakup from './pages/SalaryBreakup'
import Unauthorized from './pages/Unauthorized'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/dashboard"
            element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
          />
          <Route
            path="/payslips"
            element={<ProtectedRoute><Payslips /></ProtectedRoute>}
          />
          <Route
            path="/tax-details"
            element={<ProtectedRoute><TaxDetails /></ProtectedRoute>}
          />
          <Route
            path="/salary-breakup"
            element={<ProtectedRoute><SalaryBreakup /></ProtectedRoute>}
          />
          <Route path="/unauthorized" element={<Unauthorized />} />
        </Routes>
      </div>
    </div>
  )
}
