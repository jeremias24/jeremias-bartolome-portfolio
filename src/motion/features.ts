/**
 * Motion's feature bundle, in its own module so it is code-split.
 *
 * domMax = animations + gestures + layout animations (layout, layoutId).
 * LazyMotion (MotionProvider.tsx) imports this asynchronously, so the
 * initial JS stays small and the features arrive right after first paint.
 */
import { domMax } from 'motion/react'

export default domMax
