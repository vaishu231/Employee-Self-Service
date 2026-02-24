import React from 'react'
import jsPDF from 'jspdf'

export default function PayslipCard({ payslip }) {
  const downloadPDF = () => {
    const doc = new jsPDF()

    const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
    const monthLabel = (typeof payslip.month === 'number') ? `${monthNames[payslip.month - 1] || payslip.month}/${payslip.year}` : `${payslip.month}/${payslip.year}`

    const fmt = (n) => typeof n === 'number' ? `Rs. ${n.toLocaleString('en-IN')}` : `Rs. ${Number(n||0).toLocaleString('en-IN')}`

    const totalDeductions = Object.values(payslip.deductions || {}).reduce((a, b) => a + (Number(b) || 0), 0)

    // header
    doc.setFontSize(18)
    doc.text('Payslip', 20, 20)

    // employee / month
    doc.setFontSize(11)
    doc.text(`Employee ID: ${payslip.employeeId}`, 20, 34)
    doc.text(`Month/Year: ${monthLabel}`, 20, 42)

    // Earnings table
    doc.setFontSize(12)
    doc.text('Earnings', 20, 58)
    let y = 66
    const earnings = payslip.earnings || {}
    Object.entries(earnings).forEach(([k, v]) => {
      doc.text(`${k.charAt(0).toUpperCase() + k.slice(1)}:`, 24, y)
      doc.text(fmt(v), 140, y, { align: 'right' })
      y += 8
    })

    // Deductions table
    y += 6
    doc.text('Deductions', 20, y)
    y += 8
    const deductions = payslip.deductions || {}
    Object.entries(deductions).forEach(([k, v]) => {
      doc.text(`${k.charAt(0).toUpperCase() + k.slice(1)}:`, 24, y)
      doc.text(fmt(v), 140, y, { align: 'right' })
      y += 8
    })

    // Totals
    y += 6
    doc.setFontSize(12)
    doc.text(`Gross Salary:`, 20, y)
    doc.text(fmt(payslip.grossSalary), 140, y, { align: 'right' })
    y += 8
    doc.text(`Total Deductions:`, 20, y)
    doc.text(fmt(totalDeductions), 140, y, { align: 'right' })
    y += 8
    doc.setFontSize(14)
    doc.text(`Net Salary:`, 20, y)
    doc.text(fmt(payslip.netSalary), 140, y, { align: 'right' })

    doc.save(`payslip-${payslip.year}-${payslip.month}.pdf`)
  }

  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex justify-between items-center">
        <div>
          <div className="font-semibold text-lg">{payslip.month}/{payslip.year}</div>
          <div className="text-sm text-gray-600">Gross: ₹{payslip.grossSalary} • Net: ₹{payslip.netSalary}</div>
        </div>
        <div>
          <button onClick={downloadPDF} className="bg-green-600 text-white px-3 py-1 rounded">Download PDF</button>
        </div>
      </div>
    </div>
  )
}
