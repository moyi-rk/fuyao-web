import styles from './Card.module.scss'
import React from 'react'

export interface CardActionsProps {
  children: React.ReactNode
  className?: string
}

export const CardActions: React.FC<CardActionsProps> = ({ children, className, ...props }) => {
  return (
    <div className={`${styles.actions} ${className}`} {...props}>
      {children}
    </div>
  )
}
