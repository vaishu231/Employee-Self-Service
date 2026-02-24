import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Unauthorized() {
  const { login } = useContext(AuthContext)
  const [email, setEmail] = useState('employee@example.com')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      await login(email)
      navigate('/dashboard')
    } catch (err) {
      console.error('Login error:', err)
      const message = err?.response?.data?.message || err.message || 'Login failed'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow mt-8">
      <h2 className="text-xl font-semibold mb-4">Employee Login (dev)</h2>
      <p className="text-sm text-gray-600 mb-4">Use any email; this endpoint is provided for local testing and issues a sample employee token.</p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input value={email} onChange={e => setEmail(e.target.value)} className="w-full border px-3 py-2 rounded" />
        <button className="w-full bg-blue-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
      </form>
    </div>
  )
}
