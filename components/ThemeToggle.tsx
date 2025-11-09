'use client'
import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { applyTheme, getInitialTheme, type Theme } from '@/lib/theme'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    const initial = getInitialTheme()
    setTheme(initial)
    applyTheme(initial)
  }, [])

  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    applyTheme(next)
  }

  return (
    <button
      onClick={toggle}
      className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-text-secondary hover:text-text-primary hover:bg-gray-100 dark:hover:bg-[#1F2630] transition-smooth"
      aria-label="Alternar tema"
      title="Alternar tema"
    >
      {theme === 'light' ? <Moon className="w-4 h-4"/> : <Sun className="w-4 h-4" />}
      <span className="text-sm">{theme === 'light' ? 'Dark' : 'Light'}</span>
    </button>
  )
}
