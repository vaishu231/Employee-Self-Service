import React, { useEffect, useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { getTaxDetails } from '../services/employeeService'

export default function TaxDetails() {
  const { token } = useContext(AuthContext)
  const [data, setData] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        if (!token) return
        const res = await getTaxDetails(token)
        const data = res.data && (res.data.taxDetails || res.data)
        setData(data)
      } catch (err) {
        console.error(err)
      }
    }
    load()
  }, [token])

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Tax Details</h1>
      {!data && <div className="text-gray-600">Loading...</div>}
      {data && (
        <div className="bg-white p-4 rounded shadow max-w-lg">
          <div className="mb-2"><strong>Tax Regime:</strong> {data.taxRegime}</div>
          <div className="mb-2"><strong>Total Taxable Income:</strong> ₹{data.totalTaxableIncome}</div>
          <div className="mb-2"><strong>Total Tax Deducted:</strong> ₹{data.totalTaxDeducted}</div>
          <div className="mt-4">
            <strong>Investment Declarations:</strong>
            <ul className="list-disc ml-6 mt-2">
              {data.investments.map((inv, idx) => (
                <li key={idx}>{inv.name}: ₹{inv.amount}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
