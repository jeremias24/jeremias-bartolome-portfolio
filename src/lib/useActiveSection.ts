/**
 * Which page section is currently being read, for highlighting its nav link.
 *
 * An IntersectionObserver with a thin band near the top of the viewport (the
 * rootMargin below): the section crossing that band is "active". No scroll
 * listener, so nothing runs on every scroll frame.
 */
import { useEffect, useState } from 'react'

export function useActiveSection(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join(',')

  useEffect(() => {
    const elements = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      // Band from 30% to 40% down the viewport.
      { rootMargin: '-30% 0px -60% 0px' },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key])

  return active
}
