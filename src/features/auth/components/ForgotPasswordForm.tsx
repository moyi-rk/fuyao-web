import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Input } from '@/shared/components/Input'
import { Button } from '@/shared/components/Button'
import { useForgotPassword } from '../hooks/useAuth'
import { isValidEmail } from '../utils/authHelpers'

export const ForgotPasswordForm: React.FC = () => {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const forgotPasswordMutation = useForgotPassword()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!email) {
      setError('Email is required')
      return
    }

    if (!isValidEmail(email)) {
      setError('Invalid email format')
      return
    }

    forgotPasswordMutation.mutate(
      { email },
      {
        onSuccess: () => {
          setSubmitted(true)
        }
      }
    )
  }

  if (submitted) {
    return (
      <div className="w-full text-center">
        <div
          className="mb-6 w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full
          flex items-center justify-center mx-auto"
        >
          <svg
            className="w-8 h-8 text-green-600 dark:text-green-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Check your email</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          We've sent a password reset link to
          <br />
          <strong>{email}</strong>
        </p>

        <Link to="/login">
          <Button variant="outline" fullWidth>
            Back to login
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Forgot password?</h2>
        <p className="text-gray-600 dark:text-gray-400">
          No worries, we'll send you reset instructions.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email address"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setError('')
          }}
          error={error}
          placeholder="Enter your email"
          autoComplete="email"
          disabled={forgotPasswordMutation.isPending}
        />

        <Button
          type="submit"
          fullWidth
          disabled={forgotPasswordMutation.isPending}
          className="mt-6"
        >
          {forgotPasswordMutation.isPending ? 'Sending...' : 'Reset password'}
        </Button>

        <Link to="/login">
          <Button variant="ghost" fullWidth className="mt-4">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to login
          </Button>
        </Link>
      </form>
    </div>
  )
}
