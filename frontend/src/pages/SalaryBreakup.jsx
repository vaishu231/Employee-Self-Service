import React, { useEffect, useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { getSalaryBreakup } from '../services/employeeService'
import SalaryTable from '../components/SalaryTable'

export default function SalaryBreakup() {
  const { token } = useContext(AuthContext)
  const [salary, setSalary] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        if (!token) return
        const res = await getSalaryBreakup(token)
        const data = res.data && (res.data.salaryStructure || res.data)
        setSalary(data)
      } catch (err) {
        console.error(err)
      }
    }
    load()
  }, [token])

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Salary Breakup</h1>
      {!salary && <div className="text-gray-600">Loading...</div>}
      {salary && <SalaryTable salaryStructure={salary} />}
    </div>
  )
}
