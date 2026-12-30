import { useState } from 'react'

type Theme = 'light' | 'dark'

/**
 * index.html picks the starting theme: the saved choice, or else the system setting.
 * Only the toggle saves, so the app keeps following the system until it is used.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    setTheme(next)
    try {
      localStorage.setItem('readingviz:theme', JSON.stringify(next))
    } catch (error) {
      console.error('Could not save readingviz:theme', error)
    }
  }

  return { theme, toggleTheme }
}
