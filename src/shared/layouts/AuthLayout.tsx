import React from 'react'
import { Outlet } from 'react-router-dom'
import styles from './styles/Auth.module.scss'

export const AuthLayout: React.FC = () => {
  return (
    <div className={styles.container}>
      {/* Left Side - Branding */}
      <div className={styles.branding}>
        <div className={styles.brandingContent}>
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>
            Manage your projects and team collaboration with our powerful platform. Join thousands
            of teams already using our solution.
          </p>
          <div className={styles.features}>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>✓</div>
              <span>Secure and reliable</span>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>✓</div>
              <span>Easy to use interface</span>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>✓</div>
              <span>24/7 customer support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className={styles.formWrapper}>
        <div className={styles.formContainer}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
