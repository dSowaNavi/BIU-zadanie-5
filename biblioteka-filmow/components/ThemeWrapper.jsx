'use client'

import { useTheme } from '../context/ThemeContext'

export default function ThemeWrapper({ children }) {
  const { theme } = useTheme()

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          theme === 'dark' ? '#111' : '#fff',
        color: theme === 'dark' ? '#fff' : '#000',
      }}
    >
      {children}
    </div>
  )
}