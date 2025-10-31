import React from 'react'
import styles from '../styles/MobileOverlay.module.scss'

interface MobileOverlayProps {
  show: boolean
  onClick: () => void
}

export const MobileOverlay: React.FC<MobileOverlayProps> = ({ show, onClick }) => {
  if (!show) return null

  return <div className={`${styles.overlay} main-app-overlay`} onClick={onClick} />
}
