'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPass, setShowPass] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!form.email || !form.password) {
      setError('Please fill in all fields.')
      return
    }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    router.push('/dashboard')
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4f46e5 100%)' }}>
      <div className="card shadow-lg border-0 rounded-4" style={{ width: '100%', maxWidth: 420 }}>
        <div className="card-body p-5">
          {/* Logo */}
          <div className="text-center mb-4">
            <div className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
              style={{ width: 52, height: 52, background: '#4f46e5' }}>
              <i className="bi bi-lightning-fill text-white fs-4" />
            </div>
            <h4 className="fw-bold mb-1">Welcome back</h4>
            <p className="text-muted small">Sign in to your NexApp account</p>
          </div>

          {error && (
            <div className="alert alert-danger py-2 small d-flex align-items-center gap-2">
              <i className="bi bi-exclamation-circle-fill" /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div className="mb-3">
              <label className="form-label fw-semibold small">Email address</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="bi bi-envelope text-muted" />
                </span>
                <input type="email" className="form-control border-start-0"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>

            {/* Password */}
            <div className="mb-3">
              <div className="d-flex justify-content-between">
                <label className="form-label fw-semibold small">Password</label>
                <a href="#" className="small text-primary text-decoration-none">Forgot password?</a>
              </div>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="bi bi-lock text-muted" />
                </span>
                <input type={showPass ? 'text' : 'password'}
                  className="form-control border-start-0 border-end-0"
                  placeholder="Enter password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })} />
                <button type="button" className="input-group-text bg-light"
                  onClick={() => setShowPass(!showPass)}>
                  <i className={`bi ${showPass ? 'bi-eye-slash' : 'bi-eye'} text-muted`} />
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="mb-4 form-check">
              <input type="checkbox" className="form-check-input" id="remember" />
              <label className="form-check-label small text-muted" htmlFor="remember">
                Remember me for 30 days
              </label>
            </div>

            <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold" disabled={loading}>
              {loading ? (
                <><span className="spinner-border spinner-border-sm me-2" />Signing in...</>
              ) : (
                <><i className="bi bi-box-arrow-in-right me-2" />Sign In</>
              )}
            </button>
          </form>

          <hr className="my-3" />
          <button className="btn btn-outline-secondary w-100 py-2">
            <i className="bi bi-google me-2" />Continue with Google
          </button>
          <p className="text-center text-muted small mt-3 mb-0">
            Don't have an account?{' '}
            <a href="#" className="text-primary text-decoration-none fw-semibold">Sign up free</a>
          </p>
        </div>
      </div>
    </div>
  )
}