import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/unauthorized')
  }

  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Link to="/dashboard" className="font-bold text-lg">Payroll ESS</Link>
        </div>
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <Link to="/dashboard" className="text-sm">Dashboard</Link>
              <Link to="/payslips" className="text-sm">Payslips</Link>
              <Link to="/tax-details" className="text-sm">Tax</Link>
              <Link to="/salary-breakup" className="text-sm">Salary</Link>
              <button onClick={handleLogout} className="ml-4 bg-red-500 text-white px-3 py-1 rounded">Logout</button>
            </>
          ) : (
            <Link to="/unauthorized" className="text-sm bg-blue-500 text-white px-3 py-1 rounded">Login</Link>
          )}
        </div>
      </div>
    </nav>
  )
}
