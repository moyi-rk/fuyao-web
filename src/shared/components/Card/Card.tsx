import React from 'react'
import styles from './Card.module.scss'

type CardVariant = 'elevated' | 'flat' | 'outlined'
type CardSize = 'sm' | 'md' | 'lg'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  variant?: CardVariant
  size?: CardSize
  hoverable?: boolean
  clickable?: boolean
  loading?: boolean
  disabled?: boolean
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  variant,
  size = 'md',
  hoverable = false,
  clickable = false,
  loading = false,
  disabled = false,
  ...props
}) => {
  const cardClasses = [
    styles.card,
    variant && styles[variant],
    styles[size],
    hoverable && styles.hoverable,
    clickable && styles.clickable,
    loading && styles.loading,
    disabled && styles.disabled,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  )
}
