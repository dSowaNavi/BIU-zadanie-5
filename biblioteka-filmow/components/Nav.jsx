'use client'

import Link from 'next/link'
import { useTheme } from '../context/ThemeContext'

export default function Nav() {
  const { theme, toggleTheme } = useTheme()

  return (
    <nav>
      <Link href="/filmy">Filmy</Link>

      <button onClick={toggleTheme}>
        {theme === 'dark'
          ? 'Light mode'
          : 'Dark mode'}
      </button>
    </nav>
  )
}