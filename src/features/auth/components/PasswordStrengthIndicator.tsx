import React from 'react'
import { getPasswordStrength } from '../utils/authHelpers'

interface PasswordStrengthIndicatorProps {
  password: string
  showText?: boolean
}

export const PasswordStrengthIndicator: React.FC<PasswordStrengthIndicatorProps> = ({
  password,
  showText = true
}) => {
  if (!password) return null

  const { strength, score } = getPasswordStrength(password)

  const colors = {
    weak: 'bg-red-500',
    medium: 'bg-yellow-500',
    strong: 'bg-blue-500',
    'very-strong': 'bg-green-500'
  }

  const textColors = {
    weak: 'text-red-600 dark:text-red-400',
    medium: 'text-yellow-600 dark:text-yellow-400',
    strong: 'text-blue-600 dark:text-blue-400',
    'very-strong': 'text-green-600 dark:text-green-400'
  }

  const labels = {
    weak: 'Weak',
    medium: 'Medium',
    strong: 'Strong',
    'very-strong': 'Very Strong'
  }

  const percentage = (score / 6) * 100

  return (
    <div className="mt-2">
      <div className="flex items-center justify-between mb-1">
        {showText && (
          <span className={`text-sm font-medium ${textColors[strength]}`}>{labels[strength]}</span>
        )}
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div
          className={`${colors[strength]} h-2 rounded-full transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
