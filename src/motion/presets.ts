/** Shared springs and variants, so motion feels like one system. */
import type { Transition, Variants } from 'motion/react'

/** Snappy, slightly soft - UI elements (pills, chips, dialogs). */
export const springUi: Transition = { type: 'spring', bounce: 0.18, duration: 0.5 }

/** Parent that staggers its children in. */
export const staggerParent = (stagger = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
})

/** Child: fade, rise and un-blur. */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', stiffness: 110, damping: 18 },
  },
}
