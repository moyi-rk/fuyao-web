import React from 'react'
import { Outlet } from 'react-router-dom'
import styles from '../styles/MainContent.module.scss'

interface MainContentProps {
  isMicroApp: boolean
}

export const MainContent: React.FC<MainContentProps> = ({ isMicroApp }) => {
  return (
    <div className={styles.mainContent}>
      {/* 主应用路由内容 */}
      {!isMicroApp && (
        <main className={styles.content} style={{ display: isMicroApp ? 'none' : 'block' }}>
          <Outlet />
        </main>
      )}
    </div>
  )
}
