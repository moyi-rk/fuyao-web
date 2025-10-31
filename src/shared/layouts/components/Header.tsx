import React from 'react'
import type { User } from '@/shared/types/common'
import { Button } from '@/shared/components/Button'
import styles from '../styles/Header.module.scss'

interface HeaderProps {
  title: string
  user: User | null
  theme: 'light' | 'dark' | 'system'
  onOpenSidebar: () => void
  onToggleTheme: () => void
  onLogout: () => void
}

export const Header: React.FC<HeaderProps> = ({
  title,
  user,
  theme,
  onOpenSidebar,
  onToggleTheme,
  onLogout
}) => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.left}>
          {/* Mobile Menu Button */}
          <button onClick={onOpenSidebar} className={styles.menuButton} type="button">
            <svg className={styles.menuIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <h1 className={styles.title}>{title}</h1>
        </div>

        <div className={styles.right}>
          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className={styles.iconButton}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            type="button"
          >
            <span className={styles.buttonIcon}>{theme === 'light' ? '🌙' : '☀️'}</span>
          </button>

          {/* Notifications */}
          <button className={styles.iconButton} type="button">
            <span className={styles.buttonIcon}>🔔</span>
            <span className={styles.notificationBadge}></span>
          </button>

          {/* User Menu */}
          {user && (
            <div className={styles.userMenu}>
              <img src={user.avatar} alt={user.name} className={styles.userAvatar} />
              <span className={styles.userName}>{user.name}</span>
            </div>
          )}

          {/* Logout Button */}
          <Button onClick={onLogout} variant="danger" size="sm">
            Logout
          </Button>
        </div>
      </div>
    </header>
  )
}
