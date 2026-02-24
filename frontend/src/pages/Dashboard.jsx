import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { getDashboard } from '../services/employeeService'

export default function Dashboard() {
  const { user, token } = useContext(AuthContext)
  const [data, setData] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        const res = await getDashboard(token)
        setData(res.data)
      } catch (err) {
        console.error(err)
      }
    }

    if (token) {
      load()
    }
  }, [token])

  if (!token) {
    return <div className="p-4">Loading dashboard...</div>
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">
        Dashboard {user?.name && `- Welcome ${user.name}`}
      </h1>

      {!data && <div className="text-gray-600">Loading...</div>}

      {data && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <div className="text-sm text-gray-500">Payslips available</div>
            <div className="text-3xl font-bold">{data.payslipCount}</div>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <div className="text-sm text-gray-500">Latest payslip</div>
            {data.latestPayslip ? (
              <div>
                <div className="font-semibold">
                  {data.latestPayslip.month}/{data.latestPayslip.year}
                </div>
                <div className="text-sm text-gray-600">
                  Net: ₹{data.latestPayslip.netSalary}
                </div>
              </div>
            ) : (
              <div className="text-gray-600">No payslips found</div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
