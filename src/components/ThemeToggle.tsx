/**
 * One button that switches light <-> dark. Starts from whatever the visitor's
 * OS prefers (theme 'system'); once clicked, the choice is remembered.
 */
import { Moon, Sun } from '@phosphor-icons/react'
import { useSyncExternalStore } from 'react'
import { useTheme } from '@/lib/theme'
import { cn } from '@/lib/utils'

const media = window.matchMedia('(prefers-color-scheme: dark)')
function subscribe(listener: () => void) {
  media.addEventListener('change', listener)
  return () => media.removeEventListener('change', listener)
}

export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useTheme()
  const systemDark = useSyncExternalStore(subscribe, () => media.matches)
  const isDark = theme === 'dark' || (theme === 'system' && systemDark)

  return (
    <button
      type="button"
      className={cn('btn btn-ghost btn-icon', className)}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      {isDark ? <Sun aria-hidden /> : <Moon aria-hidden />}
    </button>
  )
}
