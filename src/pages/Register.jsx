import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { extractOtp, registerUser, resendOtp, verifyOtp } from '../utils/authApi.js'

function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    password_confirmation: '',
    terms: true,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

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
      const registerResponse = await registerUser(form)
      const otp = extractOtp(registerResponse)

      if (otp) {
        await verifyOtp(form.email, otp)
      } else {
        await resendOtp(form.email)
      }

      navigate('/login', {
        replace: true,
        state: {
          message: 'Registration successful. Please login now.',
        },
      })
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-b from-[#f7f7f7] to-[#ececec] p-5">
      <section className="w-full max-w-[540px] rounded-2xl border border-black/15 bg-white p-7 max-sm:p-5">
        <h1 className="mb-2 text-4xl font-bold">Register</h1>
        <p className="text-black/75">Create your account and start training with us.</p>
        <form className="mt-4 grid gap-2.5" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-2.5 max-sm:grid-cols-1">
            <input
              className="w-full rounded-xl border border-black/15 px-3 py-2.5 text-sm outline-none"
              name="first_name"
              type="text"
              placeholder="First name"
              required
              value={form.first_name}
              onChange={handleChange}
            />
            <input
              className="w-full rounded-xl border border-black/15 px-3 py-2.5 text-sm outline-none"
              name="last_name"
              type="text"
              placeholder="Last name"
              required
              value={form.last_name}
              onChange={handleChange}
            />
          </div>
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
          <input
            className="w-full rounded-xl border border-black/15 px-3 py-2.5 text-sm outline-none"
            name="password_confirmation"
            type="password"
            placeholder="Confirm password"
            required
            value={form.password_confirmation}
            onChange={handleChange}
          />
          <label className="flex items-center gap-2 text-sm text-black/75">
            <input
              name="terms"
              type="checkbox"
              checked={form.terms}
              onChange={handleChange}
            />
            Accept terms and conditions
          </label>
          {error ? <p className="text-sm text-red-700">{error}</p> : null}
          <button
            className="mt-1 w-full rounded-full bg-lime-400 px-4 py-2 text-sm font-bold text-black transition hover:bg-lime-500"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? 'Creating account...' : 'Register'}
          </button>
        </form>
        <p className="mt-3 text-black/75">
          Already registered? <Link to="/login">Back to login</Link>
        </p>
      </section>
    </main>
  )
}

export default Register