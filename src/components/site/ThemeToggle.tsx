import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { IconButton } from '@/components/UI/IconButton'

// The key Starlight uses, so the choice also applies to the docs.
const STORAGE_KEY = 'starlight-theme'

export function ThemeToggle() {
  const [isLight, setIsLight] = useState(false)

  // The script in Layout.astro has already set the attribute by now.
  useEffect(() => setIsLight(document.documentElement.dataset.theme === 'light'), [])

  const toggle = (): void => {
    const next = isLight ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    setIsLight(!isLight)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage can be blocked. The page still switches, it just won't be remembered.
    }
  }

  return (
    <IconButton
      icon={isLight ? Moon : Sun}
      label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      onClick={toggle}
    />
  )
}
