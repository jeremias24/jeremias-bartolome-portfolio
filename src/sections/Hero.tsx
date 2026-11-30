import { useEffect, useRef, type PointerEvent } from 'react'
import {
  animate,
  m,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import {
  ArrowDown,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
} from '@phosphor-icons/react'
import { industries, profile, socials } from '@/data/profile'
import { riseIn, staggerParent } from '@/motion/presets'

const github = socials.find((s) => s.label === 'GitHub')
const linkedin = socials.find((s) => s.label === 'LinkedIn')

/**
 * Counts up from 0 when scrolled into view. Writes textContent through a ref
 * on each frame instead of setState, so React doesn't re-render 60x/second.
 */
function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || !inView || reduce) return
    const controls = animate(0, to, {
      duration: 1.4,
      delay: 0.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = `${Math.round(v)}${suffix}`),
    })
    return () => controls.stop()
  }, [inView, reduce, to, suffix])

  // The final value is the real text: correct with JS off, for crawlers, and
  // for screen readers that read the page before the animation runs.
  return (
    <span ref={ref}>
      {to}
      {suffix}
    </span>
  )
}

/**
 * Portrait that tilts toward the cursor in 3D, with a glare that follows it.
 *
 * Pointer position lives in motion values, smoothed by springs and bound to
 * style - no React state, so moving the mouse never re-renders. Mouse only
 * (no tilt on touch), and off for reduced motion.
 */
function TiltPhoto() {
  const reduce = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const spring = { stiffness: 160, damping: 18, mass: 0.6 }
  const rotateY = useSpring(useTransform(px, [0, 1], [-9, 9]), spring)
  const rotateX = useSpring(useTransform(py, [0, 1], [9, -9]), spring)
  const glareX = useTransform(px, (v) => v * 100)
  const glareY = useTransform(py, (v) => v * 100)
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgb(255 255 255 / 0.28), transparent 55%)`
  const glareOpacity = useSpring(0, { stiffness: 200, damping: 30 })

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
    glareOpacity.set(1)
  }
  function onLeave() {
    px.set(0.5)
    py.set(0.5)
    glareOpacity.set(0)
  }

  return (
    <m.div
      className="mx-auto w-full max-w-72 md:max-w-none"
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, scale: 0.94, filter: 'blur(8px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      transition={{ type: 'spring', stiffness: 80, damping: 18, delay: 0.25 }}
    >
      <m.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="relative"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      >
        {/* WebP with a JPEG fallback, two sizes: the browser picks by screen
            width and pixel density (480px for phones, 960px for retina). */}
        <picture className="block">
          <source
            type="image/webp"
            srcSet={`${profile.photo}-480.webp 480w, ${profile.photo}-960.webp 960w`}
            sizes="(min-width: 1024px) 20rem, (min-width: 768px) 17rem, 18rem"
          />
          <img
            src={`${profile.photo}-960.jpg`}
            srcSet={`${profile.photo}-480.jpg 480w, ${profile.photo}-960.jpg 960w`}
            sizes="(min-width: 1024px) 20rem, (min-width: 768px) 17rem, 18rem"
            alt={`Portrait of ${profile.name}`}
            width={960}
            height={1280}
            fetchPriority="high"
            className="hero-photo"
          />
        </picture>
        <m.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-xl"
          style={{ background: glare, opacity: glareOpacity }}
        />
        {/* Lifted off the photo in 3D, so it parallaxes as the card tilts. */}
        <div
          aria-hidden
          className="hero-float-tag"
          style={{ transform: 'translateZ(40px)' }}
        >
          <span className="status-dot" />
          Building with React + FastAPI
        </div>
      </m.div>
    </m.div>
  )
}

export function Hero() {
  const words = `Hi, I'm ${profile.name}.`.split(' ')

  return (
    <section aria-labelledby="hero-title" className="band-navy">
      <div className="container-page py-14 sm:py-20">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_17rem] lg:grid-cols-[1fr_20rem]">
          <m.div variants={staggerParent(0.1, 0.05)} initial="hidden" animate="show">
            <m.p variants={riseIn} className="badge badge-brand">
              <span aria-hidden className="status-dot" />
              {profile.role}
            </m.p>

            {/* Word by word: the h1 staggers its own children. */}
            <m.h1
              id="hero-title"
              variants={staggerParent(0.07)}
              className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl"
            >
              {words.map((word, i) => (
                <m.span key={i} variants={riseIn} className="inline-block">
                  {word}
                  {i < words.length - 1 && ' '}
                </m.span>
              ))}
            </m.h1>

            <m.p
              variants={riseIn}
              className="text-muted-foreground mt-4 max-w-xl text-lg text-pretty"
            >
              {profile.tagline}
            </m.p>

            <m.dl variants={riseIn} className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              <div>
                <dt className="text-muted-foreground text-sm">Experience</dt>
                <dd className="font-mono text-2xl font-medium">
                  <CountUp to={profile.yearsExperience} suffix="+" /> yrs
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground text-sm">Core stack</dt>
                <dd className="font-mono text-2xl font-medium">
                  React · Laravel · FastAPI
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground text-sm">Industries</dt>
                <dd className="font-mono text-2xl font-medium">
                  <CountUp to={industries.length} />
                </dd>
              </div>
            </m.dl>

            <m.div variants={riseIn} className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-primary group">
                See my work
                <ArrowDown
                  aria-hidden
                  className="transition-transform group-hover:translate-y-0.5"
                />
              </a>
              <a
                href={profile.email ? `mailto:${profile.email}` : '#contact'}
                className="btn btn-outline"
              >
                <EnvelopeSimple aria-hidden />
                {profile.email ? 'Email me' : 'Get in touch'}
              </a>
              {github && (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost btn-icon"
                  aria-label="GitHub"
                >
                  <GithubLogo aria-hidden />
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost btn-icon"
                  aria-label="LinkedIn"
                >
                  <LinkedinLogo aria-hidden />
                </a>
              )}
            </m.div>
          </m.div>

          <TiltPhoto />
        </div>
      </div>
    </section>
  )
}
