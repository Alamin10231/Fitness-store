const API_BASE_URL = 'https://apitest.thewarriors.team/api'

function findNestedValue(source, key) {
  if (!source || typeof source !== 'object') {
    return null
  }

  if (Object.prototype.hasOwnProperty.call(source, key)) {
    return source[key]
  }

  for (const value of Object.values(source)) {
    if (value && typeof value === 'object') {
      const nested = findNestedValue(value, key)
      if (nested !== null && nested !== undefined) {
        return nested
      }
    }
  }

  return null
}

async function postForm(path, payload) {
  const formData = new FormData()

  Object.entries(payload).forEach(([key, value]) => {
    formData.append(key, String(value))
  })

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    body: formData,
  })

  const result = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(result?.message || 'Request failed. Please try again.')
  }

  return result
}

export function registerUser(payload) {
  return postForm('/register', payload)
}

export function verifyOtp(email, otp) {
  return postForm('/verify_otp', { email, otp })
}

export function resendOtp(email) {
  return postForm('/resend_otp', { email })
}

export function loginUser(payload) {
  return postForm('/login', payload)
}

export function extractOtp(response) {
  return findNestedValue(response, 'otp')
}

export function extractToken(response) {
  return findNestedValue(response, 'token')
}

export function extractMessage(response, fallback = 'Operation completed successfully.') {
  return findNestedValue(response, 'message') || fallback
}