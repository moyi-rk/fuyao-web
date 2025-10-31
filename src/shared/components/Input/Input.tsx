import React from 'react'
import styles from './Input.module.scss'

type InputSize = 'sm' | 'md' | 'lg'

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  error?: string
  helperText?: string
  size?: InputSize
  fullWidth?: boolean
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  className = '',
  size = 'md',
  fullWidth = true,
  ...props
}) => {
  const inputClasses = [
    styles.input,
    error && styles.inputError,
    styles[size],
    fullWidth && styles.fullWidth,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={styles.container}>
      {label && <label className={styles.label}>{label}</label>}

      <input className={inputClasses} {...props} />

      {error && <p className={styles.error}>{error}</p>}

      {helperText && !error && <p className={styles.helperText}>{helperText}</p>}
    </div>
  )
}
