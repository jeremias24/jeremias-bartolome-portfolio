/**
 * The text-led sections: About, Work Experience, Education, Contact and the
 * footer. Skills and Projects carry more interaction and live in their own
 * files.
 *
 * Section titles use the standard resume headings ("Work Experience",
 * "Education") so recruiters - and any parser reading the page - find them.
 */
import { useRef } from 'react'
import { m, useReducedMotion, useScroll, useSpring } from 'motion/react'
import {
  ArrowSquareOut,
  BookOpenText,
  Buildings,
  Certificate,
  EnvelopeSimple,
  GraduationCap,
  MapPin,
} from '@phosphor-icons/react'
import {
  about,
  certifications,
  education,
  experience,
  languages,
  profile,
  publications,
  socials,
  softSkills,
} from '@/data/profile'
import { riseIn, staggerParent } from '@/motion/presets'
import { Section } from '@/sections/Section'

export function About() {
  return (
    <Section id="about" eyebrow="01 / About" title="Profile">
      <m.div
        className="max-w-3xl space-y-4 text-lg leading-relaxed text-pretty"
        variants={staggerParent(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {about.map((paragraph) => (
          <m.p key={paragraph.slice(0, 24)} variants={riseIn}>
            {paragraph}
          </m.p>
        ))}
      </m.div>
    </Section>
  )
}

/**
 * The timeline's line draws itself as you scroll through the section:
 * useScroll tracks this list's position in the viewport (0 when its top is
 * 75% down the screen, 1 when its bottom reaches the middle), a spring
 * smooths it, and it drives scaleY. All motion values - no re-renders.
 */
export function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 75%', 'end 50%'],
  })
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <Section
      id="experience"
      eyebrow="03 / Experience"
      title="Work Experience"
      lead={`${profile.yearsExperience}+ years across ${experience.length} companies, from IT support to software engineering.`}
    >
      <ol ref={listRef} className="timeline">
        <m.span
          aria-hidden
          className="timeline-progress"
          style={{ scaleY: reduce ? 1 : scaleY }}
        />
        {experience.map((job) => (
          <m.li
            key={`${job.company}-${job.period}`}
            className="relative"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerParent(0.08)}
          >
            <m.span
              aria-hidden
              className="timeline-dot"
              variants={{ hidden: { scale: 0 }, show: { scale: 1 } }}
              transition={{ type: 'spring', stiffness: 500, damping: 20 }}
            />
            <m.div
              variants={riseIn}
              className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1"
            >
              <div>
                <h3 className="text-lg font-semibold">{job.role}</h3>
                <p className="text-muted-foreground mt-0.5 flex flex-wrap items-center gap-x-2 text-sm">
                  <Buildings aria-hidden className="size-4" />
                  <span className="text-foreground font-medium">
                    {profile.showEmployers ? job.company : job.industry}
                  </span>
                  {profile.showEmployers && <span>· {job.industry}</span>}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {job.type && <span className="badge badge-brand">{job.type}</span>}
                <p className="badge badge-muted font-mono">{job.period}</p>
              </div>
            </m.div>
            <ul className="text-muted-foreground mt-3 max-w-3xl list-disc space-y-1.5 pl-5 marker:text-current/40">
              {job.points.map((point) => (
                <m.li key={point.slice(0, 24)} variants={riseIn}>
                  {point}
                </m.li>
              ))}
            </ul>
            <m.p variants={riseIn} className="stack-list mt-3">
              {job.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </m.p>
          </m.li>
        ))}
      </ol>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" eyebrow="04 / Education" title="Education">
      <m.div
        className="grid gap-4 sm:grid-cols-2"
        variants={staggerParent(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {education.map((item) => (
          <m.div key={item.degree} variants={riseIn} className="card px-5">
            <div className="flex items-start gap-3">
              <span className="bg-brand/10 text-brand flex size-10 shrink-0 items-center justify-center rounded-lg">
                <GraduationCap aria-hidden weight="duotone" className="size-6" />
              </span>
              <div>
                <h3 className="font-semibold">{item.degree}</h3>
                <p className="text-muted-foreground text-sm">{item.school}</p>
                <p className="text-muted-foreground mt-2 font-mono text-xs">
                  {item.period}
                </p>
                {item.thesis && (
                  <p className="mt-3 border-t pt-3 text-sm leading-relaxed">
                    <span className="text-muted-foreground">Thesis: </span>
                    <cite className="not-italic">{item.thesis}</cite>
                  </p>
                )}
              </div>
            </div>
          </m.div>
        ))}
      </m.div>

      {certifications.length > 0 && (
        <div className="reveal mt-10">
          <h3 className="flex items-center gap-2 font-semibold">
            <Certificate aria-hidden weight="duotone" className="text-brand size-5" />
            Vocational Training & Certifications
          </h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {certifications.map((cert) => (
              <li key={cert.name} className="card gap-1 px-5">
                <p className="font-medium">{cert.name}</p>
                <p className="text-muted-foreground text-sm">
                  {cert.issuer}
                  {cert.via && <> · {cert.via}</>}
                </p>
                {cert.year && (
                  <p className="text-muted-foreground font-mono text-xs">{cert.year}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {publications.length > 0 && (
        <div className="reveal mt-10">
          <h3 className="flex items-center gap-2 font-semibold">
            <BookOpenText aria-hidden weight="duotone" className="text-brand size-5" />
            Research & Publications
          </h3>
          <ul className="mt-3 space-y-3">
            {publications.map((pub) => (
              <li key={pub.title} className="card gap-2 px-5">
                <cite className="font-medium not-italic">
                  {pub.href ? (
                    <a
                      href={pub.href}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-brand underline-offset-4 hover:underline"
                    >
                      {pub.title}
                    </a>
                  ) : (
                    pub.title
                  )}
                </cite>
                {pub.venue && (
                  <p className="text-muted-foreground text-sm">{pub.venue}</p>
                )}
                <p className="flex flex-wrap gap-2">
                  <span className="badge badge-muted">{pub.role}</span>
                  <span
                    className={`badge ${pub.status === 'Published' ? 'badge-success' : 'badge-warning'}`}
                  >
                    {pub.status}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <dl className="reveal mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <dt className="text-sm font-semibold">Languages</dt>
          <dd className="text-muted-foreground mt-1 text-sm">{languages.join(' · ')}</dd>
        </div>
        <div>
          <dt className="text-sm font-semibold">Soft skills</dt>
          <dd className="text-muted-foreground mt-1 text-sm">{softSkills.join(' · ')}</dd>
        </div>
      </dl>
    </Section>
  )
}

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="06 / Contact"
      title="Let's work together"
      lead="Open to software engineering roles and freelance projects. Email is the quickest way to reach me."
    >
      <m.div
        className="flex flex-wrap gap-3"
        variants={staggerParent(0.06)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        {profile.email && (
          <m.a
            variants={riseIn}
            href={`mailto:${profile.email}`}
            className="btn btn-primary"
          >
            <EnvelopeSimple aria-hidden />
            {profile.email}
          </m.a>
        )}
        {socials.map((social) => (
          <m.a
            key={social.label}
            variants={riseIn}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline group"
          >
            {social.label}
            <ArrowSquareOut
              aria-hidden
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </m.a>
        ))}
      </m.div>

      <div className="reveal text-muted-foreground mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm">
        <p className="flex items-center gap-1.5">
          <MapPin aria-hidden className="size-4" />
          {profile.location}
        </p>
        <p>References available on request.</p>
      </div>
    </Section>
  )
}

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="band-navy py-8">
      <div className="container-page text-muted-foreground flex flex-wrap justify-between gap-2 text-sm">
        <p>
          © {YEAR} {profile.name}
        </p>
        <p>{profile.role} · Calamba City, Laguna</p>
      </div>
    </footer>
  )
}
