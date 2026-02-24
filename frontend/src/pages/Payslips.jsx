import React, { useEffect, useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { getPayslips } from '../services/employeeService'
import PayslipCard from '../components/PayslipCard'

export default function Payslips() {
  const { token } = useContext(AuthContext)
  const [payslips, setPayslips] = useState([])

  useEffect(() => {
    async function load() {
      try {
        if (!token) return
        const res = await getPayslips(token)
        // handle either { payslips: [...] } or an array directly
        const data = res.data && (res.data.payslips || res.data)
        setPayslips(Array.isArray(data) ? data : [])
      } catch (err) {
        console.error(err)
      }
    }
    load()
  }, [token])

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Payslips</h1>
      <div className="grid gap-4">
        {payslips.map(p => (
          <PayslipCard key={`${p.year}-${p.month}`} payslip={p} />
        ))}
        {payslips.length === 0 && <div className="text-gray-600">No payslips available</div>}
      </div>
    </div>
  )
}
