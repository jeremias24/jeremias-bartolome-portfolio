/**
 * App-wide Motion setup.
 *
 * LazyMotion + `m` components instead of `motion`: the `motion` component
 * bundles every feature up front (~34kb); `m` is a thin shell and the
 * features load async from ./features. `strict` throws if anyone imports
 * `motion` by mistake, so the saving can't silently regress.
 *
 * reducedMotion="user": when the OS asks for reduced motion, Motion drops
 * transform and layout animations and keeps opacity/colour - the page still
 * feels responsive without moving things around.
 */
import type { ReactNode } from 'react'
import { LazyMotion, MotionConfig } from 'motion/react'

const loadFeatures = () => import('@/motion/features').then((mod) => mod.default)

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
