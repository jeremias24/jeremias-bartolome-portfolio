/**
 * Projects: filterable, expandable, and each card morphs into a dialog.
 *
 * - Category filter: same sliding-pill pattern as Skills (layoutId), and
 *   the grid reflows with `layout` + AnimatePresence mode="popLayout".
 * - "Show all": the grid starts at PREVIEW cards; expanding just adds the
 *   rest, and layout animation handles the rest of the page moving down.
 * - Card -> dialog: card and Base UI Dialog popup share a layoutId, so
 *   Motion animates one box into the other. Base UI provides focus trap,
 *   Esc, scroll lock and focus return; Motion goes in through `render`,
 *   with a controlled `open`, a keepMounted Portal and AnimatePresence so
 *   the exit animation plays (per Motion's Base UI guide).
 * - Spotlight: CSS variables set on pointermove - no React state.
 */
import { useState, type CSSProperties, type PointerEvent } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { AnimatePresence, LayoutGroup, m } from 'motion/react'
import {
  ArrowsOutSimple,
  Briefcase,
  CaretDown,
  CheckCircle,
  Cpu,
  DeviceMobile,
  type Icon,
  Sparkle,
  Student,
  User,
  Wrench,
  X,
} from '@phosphor-icons/react'
import { projects, type Project, type ProjectCategory } from '@/data/profile'
import { riseIn, springUi, staggerParent } from '@/motion/presets'
import { Section } from '@/sections/Section'

const PREVIEW = 9
const ALL = 'All'

const CATEGORY_ICON: Record<ProjectCategory, Icon> = {
  'Business systems': Briefcase,
  Mobile: DeviceMobile,
  AI: Sparkle,
  IoT: Cpu,
  'Platform & tools': Wrench,
}
const CATEGORIES = Object.keys(CATEGORY_ICON) as ProjectCategory[]

const slug = (p: Project) => p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
const morph = { type: 'spring', bounce: 0.14, duration: 0.55 } as const

function spotlight(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
}

function Badges({ project }: { project: Project }) {
  const CategoryIcon = CATEGORY_ICON[project.category]
  return (
    <span className="flex flex-wrap gap-1.5">
      <span className="badge badge-muted">
        <CategoryIcon aria-hidden />
        {project.category}
      </span>
      {project.personal && (
        <span className="badge badge-success">
          <User aria-hidden />
          Personal
        </span>
      )}
      {project.thesis && (
        <span className="badge badge-info">
          <Student aria-hidden />
          Thesis
        </span>
      )}
    </span>
  )
}

function StackList({ stack }: { stack: string[] }) {
  return (
    <p className="stack-list">
      {stack.map((tech) => (
        <span key={tech}>{tech}</span>
      ))}
    </p>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<string>(ALL)
  const [expanded, setExpanded] = useState(false)
  const [open, setOpen] = useState<Project | null>(null)

  const filtered =
    filter === ALL ? projects : projects.filter((p) => p.category === filter)
  const visible = expanded ? filtered : filtered.slice(0, PREVIEW)
  const hidden = filtered.length - visible.length
  const count = (c: string) =>
    c === ALL ? projects.length : projects.filter((p) => p.category === c).length

  return (
    <Section
      id="projects"
      eyebrow="05 / Projects"
      title="Projects"
      lead={`${projects.length} projects across business systems, mobile, AI, IoT and developer tooling.`}
    >
      <LayoutGroup id="projects">
        <div className="mb-8">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="filter-bar reveal"
          >
            {[ALL, ...CATEGORIES].map((c) => {
              const isOn = filter === c
              const CategoryIcon = c === ALL ? null : CATEGORY_ICON[c as ProjectCategory]
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={isOn}
                  onClick={() => setFilter(c)}
                  className="filter-btn"
                >
                  {isOn && (
                    <m.span
                      layoutId="project-filter-pill"
                      className="filter-pill"
                      transition={springUi}
                    />
                  )}
                  {CategoryIcon && <CategoryIcon aria-hidden weight="duotone" />}
                  {c}
                  <span className="filter-count">{count(c)}</span>
                </button>
              )
            })}
          </div>
        </div>

        <m.ul
          layout
          className="card-grid"
          style={{ '--card-min': '18rem' } as CSSProperties}
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => {
              const id = slug(project)
              return (
                // Each card owns its entrance. (Inheriting a one-shot
                // whileInView from the grid left cards that mount later -
                // after a filter change or "Show all" - stuck at opacity 0.)
                <m.li
                  key={id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    type: 'spring',
                    stiffness: 110,
                    damping: 18,
                    // Stagger across a row of three; later rows reveal as
                    // they scroll in.
                    delay: (index % 3) * 0.06,
                  }}
                  exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.15 } }}
                  className="flex"
                >
                  <m.button
                    type="button"
                    layoutId={`project-${id}`}
                    transition={morph}
                    // Inline radius so Motion corrects it during the scale.
                    style={{ borderRadius: 10 }}
                    onClick={() => setOpen(project)}
                    onPointerMove={spotlight}
                    className="card project-card"
                    aria-haspopup="dialog"
                  >
                    <div className="card-header gap-3">
                      <Badges project={project} />
                      <m.h3
                        layoutId={`project-title-${id}`}
                        transition={morph}
                        className="card-title text-base"
                      >
                        {project.title}
                      </m.h3>
                    </div>
                    <div className="card-content flex flex-1 flex-col gap-4">
                      <p className="text-muted-foreground flex-1 text-sm leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex items-end justify-between gap-3">
                        <StackList stack={project.stack} />
                        <ArrowsOutSimple aria-hidden className="project-card-hint" />
                      </div>
                    </div>
                  </m.button>
                </m.li>
              )
            })}
          </AnimatePresence>
        </m.ul>

        {(hidden > 0 || expanded) && filtered.length > PREVIEW && (
          <m.div layout className="mt-8 flex justify-center">
            <button
              type="button"
              className="btn btn-outline group"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? 'Show fewer' : `Show all ${filtered.length}`}
              <CaretDown
                aria-hidden
                className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
              />
            </button>
          </m.div>
        )}
      </LayoutGroup>

      <Dialog.Root
        open={open !== null}
        onOpenChange={(isOpen) => !isOpen && setOpen(null)}
      >
        <AnimatePresence>
          {open && (
            <Dialog.Portal keepMounted>
              <Dialog.Backdrop
                render={
                  <m.div
                    className="project-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                }
              />
              <Dialog.Popup
                render={
                  <m.div
                    layoutId={`project-${slug(open)}`}
                    transition={morph}
                    style={{ borderRadius: 16 }}
                    className="project-dialog"
                  />
                }
              >
                <div className="flex items-start justify-between gap-3 p-6 pb-0">
                  <Dialog.Title
                    render={
                      <m.h2
                        layoutId={`project-title-${slug(open)}`}
                        transition={morph}
                        className="text-xl font-semibold tracking-tight"
                      />
                    }
                  >
                    {open.title}
                  </Dialog.Title>
                  <Dialog.Close
                    className="btn btn-ghost btn-icon -mt-1 -mr-2"
                    aria-label="Close"
                  >
                    <X aria-hidden />
                  </Dialog.Close>
                </div>

                {/* Content fades in after the morph, and out before it. */}
                <m.div
                  className="space-y-5 p-6"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { delay: 0.18, duration: 0.25 },
                  }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                >
                  <Badges project={open} />
                  <Dialog.Description className="text-muted-foreground leading-relaxed">
                    {open.description}
                  </Dialog.Description>
                  <m.ul
                    className="space-y-2.5"
                    variants={staggerParent(0.06, 0.22)}
                    initial="hidden"
                    animate="show"
                  >
                    {open.highlights.map((point) => (
                      <m.li
                        key={point}
                        variants={riseIn}
                        className="flex gap-2.5 text-sm"
                      >
                        <CheckCircle
                          aria-hidden
                          weight="duotone"
                          className="text-brand mt-0.5 size-4 shrink-0"
                        />
                        {point}
                      </m.li>
                    ))}
                  </m.ul>
                  <div className="border-t pt-4">
                    <StackList stack={open.stack} />
                  </div>
                </m.div>
              </Dialog.Popup>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </Section>
  )
}
