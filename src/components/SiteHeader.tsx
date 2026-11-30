/**
 * Sticky header: name, section links, theme switch.
 *
 * Desktop: the active-section highlight is ONE element with a layoutId, so
 * Motion glides it between links (a shared-element transition) instead of
 * one highlight vanishing while another appears.
 *
 * Phone: links in a Base UI Dialog drawer (focus trapped, Esc closes, focus
 * returns to the menu button); the links stagger in each time it opens.
 */
import { useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { m } from 'motion/react'
import { List, X } from '@phosphor-icons/react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { profile } from '@/data/profile'
import { riseIn, springUi, staggerParent } from '@/motion/presets'
import { useActiveSection } from '@/lib/useActiveSection'
import { initials } from '@/lib/utils'

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

function Brand() {
  return (
    <a href="#top" className="brand rounded-md">
      <span aria-hidden className="brand-mark">
        {initials(profile.name.split(',')[0] ?? profile.name)}
      </span>
      <span>{profile.name}</span>
    </a>
  )
}

export function SiteHeader() {
  const active = useActiveSection(SECTIONS.map((s) => s.id))
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header band-navy">
      <div className="container-page flex h-14 items-center gap-2">
        <Brand />

        <nav aria-label="Sections" className="ml-auto hidden items-center gap-1 md:flex">
          {SECTIONS.map((section) => {
            const current = active === section.id
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="nav-link"
                aria-current={current ? 'true' : undefined}
              >
                {current && (
                  <m.span
                    layoutId="nav-pill"
                    className="nav-pill"
                    transition={springUi}
                  />
                )}
                {section.label}
              </a>
            )
          })}
        </nav>

        <ThemeToggle className="ml-auto md:ml-2" />

        <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
          <Dialog.Trigger
            className="btn btn-ghost btn-icon md:hidden"
            aria-label="Open menu"
          >
            <List aria-hidden />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Backdrop className="drawer-backdrop" />
            <Dialog.Popup className="mobile-nav" aria-label="Menu">
              <div className="flex h-14 items-center justify-between border-b px-4">
                <Brand />
                <Dialog.Close className="btn btn-ghost btn-icon" aria-label="Close menu">
                  <X aria-hidden />
                </Dialog.Close>
              </div>
              {/* Mounted fresh on every open, so the stagger replays. */}
              <m.nav
                aria-label="Sections"
                className="flex flex-col gap-1 p-3"
                variants={staggerParent(0.05, 0.1)}
                initial="hidden"
                animate="show"
              >
                {SECTIONS.map((section) => (
                  <m.a
                    key={section.id}
                    variants={riseIn}
                    href={`#${section.id}`}
                    className="nav-link"
                    aria-current={active === section.id ? 'true' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {section.label}
                  </m.a>
                ))}
              </m.nav>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  )
}
