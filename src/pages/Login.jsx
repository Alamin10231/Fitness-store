import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { extractToken, loginUser } from '../utils/authApi.js'
import { setAuthToken } from '../utils/authStorage.js'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({
    email: '',
    password: '',
    remember_me: true,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [message] = useState(location.state?.message || '')

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const response = await loginUser(form)
      const token = extractToken(response)

      if (!token) {
        throw new Error('Login succeeded but token was not found in API response.')
      }

      setAuthToken(token)
      navigate('/', { replace: true })
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-b from-[#f7f7f7] to-[#ececec] p-5">
      <section className="w-full max-w-[540px] rounded-2xl border border-black/15 bg-white p-7 max-sm:p-5">
        <h1 className="mb-2 text-4xl font-bold">Login</h1>
        <p className="text-black/75">Enter your account credentials to continue.</p>
        <form className="mt-4 grid gap-2.5" onSubmit={handleSubmit}>
          <input
            className="w-full rounded-xl border border-black/15 px-3 py-2.5 text-sm outline-none"
            name="email"
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={handleChange}
          />
          <input
            className="w-full rounded-xl border border-black/15 px-3 py-2.5 text-sm outline-none"
            name="password"
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={handleChange}
          />
          <label className="flex items-center gap-2 text-sm text-black/75">
            <input
              name="remember_me"
              type="checkbox"
              checked={form.remember_me}
              onChange={handleChange}
            />
            Remember me
          </label>
          {message ? <p className="text-sm text-green-700">{message}</p> : null}
          {error ? <p className="text-sm text-red-700">{error}</p> : null}
          <button
            className="mt-1 w-full rounded-full bg-lime-400 px-4 py-2 text-sm font-bold text-black transition hover:bg-lime-500"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? 'Signing in...' : 'Login'}
          </button>
        </form>
        <p className="mt-3 text-black/75">
          New user? <Link to="/register">Create account</Link>
        </p>
      </section>
    </main>
  )
}

export default Login