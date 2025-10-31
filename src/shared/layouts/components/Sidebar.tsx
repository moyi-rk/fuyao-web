import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { User } from '@/shared/types/common'
import styles from '../styles/Sidebar.module.scss'

export interface NavItem {
  path: string
  icon: string
  label: string
}

export interface SidebarProps {
  isOpen: boolean
  isCollapsed: boolean
  isPinned: boolean
  user: User | null
  navItems: NavItem[]
  onClose: () => void
  onToggleCollapse: () => void
  onTogglePin: () => void
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  isCollapsed,
  isPinned,
  user,
  navItems,
  onClose,
  onToggleCollapse,
  onTogglePin
}) => {
  const location = useLocation()

  const isActivePath = (path: string) =>
    location.pathname === path || location.pathname.startsWith(path + '/')

  const sidebarClasses = [
    styles.sidebar,
    'main-app-sidebar',
    isCollapsed ? styles.collapsed : styles.expanded,
    isOpen ? styles.open : styles.closed
  ].join(' ')

  return (
    <aside className={sidebarClasses}>
      {/* Logo & Controls */}
      <div className={styles.header}>
        {!isCollapsed && <h2 className={styles.logo}>MyApp</h2>}

        <div className={styles.controls}>
          {/* Collapse Toggle (Desktop) */}
          <button
            onClick={onToggleCollapse}
            className={`${styles.iconButton} ${styles.desktopOnly}`}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            type="button"
          >
            <svg
              className={`${styles.icon} ${isCollapsed ? styles.rotated : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Pin Toggle */}
          {!isCollapsed && (
            <button
              onClick={onTogglePin}
              className={`${styles.iconButton} ${isPinned ? styles.pinned : ''}`}
              title={isPinned ? 'Unpin sidebar' : 'Pin sidebar'}
              type="button"
            >
              <svg
                className={styles.icon}
                fill={isPinned ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                />
              </svg>
            </button>
          )}

          {/* Close Button (Mobile) */}
          <button
            onClick={onClose}
            className={`${styles.iconButton} ${styles.mobileOnly}`}
            type="button"
          >
            <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`${styles.navItem} ${isActivePath(item.path) ? styles.active : ''} ${
                  isCollapsed ? styles.centered : ''
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                {!isCollapsed && <span className={styles.navLabel}>{item.label}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Section */}
      {user && (
        <div className={styles.userSection}>
          {!isCollapsed ? (
            <div className={styles.userInfo}>
              <img src={user.avatar} alt={user.name} className={styles.avatar} />
              <div className={styles.userDetails}>
                <p className={styles.userName}>{user.name}</p>
                <p className={styles.userEmail}>{user.email}</p>
              </div>
            </div>
          ) : (
            <div className={styles.userInfoCentered}>
              <img src={user.avatar} alt={user.name} className={styles.avatar} title={user.name} />
            </div>
          )}
        </div>
      )}
    </aside>
  )
}
