import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  /** Small mono label above the title, e.g. "01 / About". */
  eyebrow: string
  title: string
  lead?: string
  children: ReactNode
}

/** The shared frame of every content section: anchor, heading, lead text. */
export function Section({ id, eyebrow, title, lead, children }: SectionProps) {
  const titleId = `${id}-title`
  return (
    <section id={id} aria-labelledby={titleId} className="section">
      <div className="container-page">
        <div className="reveal">
          <p className="section-eyebrow">{eyebrow}</p>
          <h2 id={titleId} className="section-title">
            {title}
          </h2>
          {lead && <p className="section-lead">{lead}</p>}
        </div>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}
