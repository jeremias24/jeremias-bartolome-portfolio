/**
 * Floating "back to top" button with a ring that fills as you scroll.
 *
 * The ring is an SVG circle whose pathLength is bound straight to
 * scrollYProgress - a motion value, so scrolling updates the ring without a
 * single React render. React state only flips when the button should
 * appear or disappear, and AnimatePresence plays its exit.
 */
import { useState } from 'react'
import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react'
import { ArrowUp } from '@phosphor-icons/react'
import { springUi } from '@/motion/presets'

export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  })
  const [visible, setVisible] = useState(false)

  // Same-value setState is a no-op, so this re-renders only on the flip.
  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > window.innerHeight * 0.8))

  return (
    <AnimatePresence>
      {visible && (
        <m.a
          href="#top"
          aria-label="Back to top"
          className="back-to-top"
          initial={{ opacity: 0, scale: 0.6, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 16 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          transition={springUi}
        >
          <svg aria-hidden viewBox="0 0 48 48" className="back-to-top-ring">
            <circle cx="24" cy="24" r="21" className="back-to-top-track" />
            <m.circle
              cx="24"
              cy="24"
              r="21"
              className="back-to-top-progress"
              style={{ pathLength: progress }}
            />
          </svg>
          <ArrowUp aria-hidden weight="bold" className="relative size-5" />
        </m.a>
      )}
    </AnimatePresence>
  )
}
