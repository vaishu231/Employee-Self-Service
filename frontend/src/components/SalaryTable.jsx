import React from 'react'

export default function SalaryTable({ salaryStructure }) {
  const { earnings, deductions, grossSalary, netSalary } = salaryStructure
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-3">Earnings</h3>
      <table className="w-full mb-4">
        <tbody>
          <tr className="border-t"><td className="py-2">Basic</td><td className="py-2 text-right">₹{earnings.basic}</td></tr>
          <tr className="border-t"><td className="py-2">HRA</td><td className="py-2 text-right">₹{earnings.hra}</td></tr>
          <tr className="border-t"><td className="py-2">Allowances</td><td className="py-2 text-right">₹{earnings.allowances}</td></tr>
        </tbody>
      </table>

      <h3 className="font-semibold mb-3">Deductions</h3>
      <table className="w-full mb-4">
        <tbody>
          <tr className="border-t"><td className="py-2">PF</td><td className="py-2 text-right">₹{deductions.pf}</td></tr>
          <tr className="border-t"><td className="py-2">ESI</td><td className="py-2 text-right">₹{deductions.esi}</td></tr>
          <tr className="border-t"><td className="py-2">Professional Tax</td><td className="py-2 text-right">₹{deductions.professionalTax}</td></tr>
          <tr className="border-t"><td className="py-2">Income Tax</td><td className="py-2 text-right">₹{deductions.incomeTax}</td></tr>
        </tbody>
      </table>

      <div className="flex justify-between font-semibold">
        <div>Gross Salary</div>
        <div>₹{grossSalary}</div>
      </div>
      <div className="flex justify-between font-semibold mt-2">
        <div>Net Salary</div>
        <div>₹{netSalary}</div>
      </div>
    </div>
  )
}
