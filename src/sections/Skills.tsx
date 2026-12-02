/**
 * Skills as a filterable logo cloud or grid.
 *
 * - The selected-filter pill is one element with a layoutId: it slides from
 *   button to button rather than blinking.
 * - Cloud view (components/IconCloud): a 3D sphere that spins on its own;
 *   drag to spin, click a logo to bring it to the front. The focused skill is
 *   named below it. The same skills are also a visually hidden list, so
 *   screen readers and ATS crawlers get the names as text.
 * - Grid view: every logo at once, names in tooltips - for scanning. It is
 *   the default on small screens, where a sphere is fiddly.
 */
import { useMemo, useState, type CSSProperties } from 'react'
import { Tooltip } from '@base-ui/react/tooltip'
import { Globe, SquaresFour } from '@phosphor-icons/react'
import { AnimatePresence, LayoutGroup, m } from 'motion/react'
import { IconCloud, type CloudItem } from '@/components/IconCloud'
import { earlierSkills, otherSkills, skillGroups } from '@/data/profile'
import { brandColor, skillIcons } from '@/data/skillIcons'
import { springUi } from '@/motion/presets'
import { Section } from '@/sections/Section'

const ALL = 'All'
type View = 'cloud' | 'grid'
const VIEWS = [
  { id: 'cloud', label: 'Cloud', icon: Globe },
  { id: 'grid', label: 'Grid', icon: SquaresFour },
] as const

const initialView = (): View =>
  window.matchMedia('(max-width: 639px)').matches ? 'grid' : 'cloud'
const allSkills = skillGroups.flatMap((group) =>
  group.skills.map((skill) => ({ skill, group })),
)

export function Skills() {
  const [filter, setFilter] = useState<string>(ALL)
  const [view, setView] = useState<View>(initialView)
  const selected = skillGroups.find((g) => g.title === filter)
  const visible = useMemo(
    () => (selected ? allSkills.filter((s) => s.group === selected) : allSkills),
    [selected],
  )
  const [focused, setFocused] = useState<number | null>(null)
  const items = useMemo<CloudItem[]>(
    () =>
      visible.map(({ skill, group }) => ({
        name: skill,
        group: group.title,
        path: skillIcons[skill]?.path,
        color: skillIcons[skill]?.hex,
        fallback: skillIcons[skill] ? undefined : group.icon,
      })),
    [visible],
  )
  const current = focused != null ? items[focused] : undefined

  return (
    <Section
      id="skills"
      eyebrow="02 / Skills"
      title="What I work with now"
      lead="The tools I use day to day. Filter by where they sit in a system."
    >
      <LayoutGroup id="skills">
        <div
          role="group"
          aria-label="Filter skills by area"
          className="filter-bar reveal"
        >
          {[ALL, ...skillGroups.map((g) => g.title)].map((title) => {
            const isOn = filter === title
            const group = skillGroups.find((g) => g.title === title)
            return (
              <button
                key={title}
                type="button"
                aria-pressed={isOn}
                onClick={() => {
                  setFilter(title)
                  setFocused(null)
                }}
                className="filter-btn"
              >
                {isOn && (
                  <m.span
                    layoutId="skill-filter-pill"
                    className="filter-pill"
                    transition={springUi}
                  />
                )}
                {group && <group.icon aria-hidden weight="duotone" />}
                {title}
                <span className="filter-count">
                  {group ? group.skills.length : allSkills.length}
                </span>
              </button>
            )
          })}
        </div>

        {/* Crossfade the caption; mode="wait" finishes the exit first. */}
        <div className="mt-5 flex min-h-8 flex-wrap items-center justify-between gap-3">
          <div aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <m.p
                key={filter}
                className="text-muted-foreground text-sm"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                {selected
                  ? selected.summary
                  : `${allSkills.length} tools across ${skillGroups.length} areas.`}
              </m.p>
            </AnimatePresence>
          </div>

          <div role="group" aria-label="Skills view" className="view-switch">
            {VIEWS.map(({ id, label, icon: ViewIcon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={view === id}
                onClick={() => {
                  setView(id)
                  setFocused(null)
                }}
                className="view-switch-btn"
              >
                {view === id && (
                  <m.span
                    layoutId="skill-view-pill"
                    className="filter-pill"
                    transition={springUi}
                  />
                )}
                <ViewIcon aria-hidden weight="duotone" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {view === 'cloud' ? (
          <>
            <IconCloud items={items} focused={focused} onFocusChange={setFocused} />

            {/* The focused skill, or a hint until one is picked. */}
            <div
              className="flex min-h-14 flex-col items-center text-center"
              aria-live="polite"
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={current?.name ?? 'hint'}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  {current ? (
                    <>
                      <p className="text-lg font-semibold">{current.name}</p>
                      <p className="text-muted-foreground text-sm">{current.group}</p>
                    </>
                  ) : (
                    <p className="text-muted-foreground text-sm">
                      Drag to spin · click a logo to focus it
                    </p>
                  )}
                </m.div>
              </AnimatePresence>
            </div>

            <ul className="sr-only">
              {visible.map(({ skill, group }) => (
                <li key={`${group.title}:${skill}`}>{skill}</li>
              ))}
            </ul>
          </>
        ) : (
          /* One provider: after the first tooltip opens, moving along the
             row shows the next name at once instead of waiting again. */
          <Tooltip.Provider delay={150} closeDelay={0}>
            <m.ul layout className="mt-4 flex flex-wrap gap-2.5">
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map(({ skill, group }) => {
                  const logo = skillIcons[skill]
                  const color = logo && brandColor(logo)
                  return (
                    <m.li
                      key={`${group.title}:${skill}`}
                      layout
                      initial={{ opacity: 0, scale: 0.6, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, scale: 0.6, filter: 'blur(4px)' }}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    >
                      <Tooltip.Root>
                        {/* A button so keyboard users get the name on focus;
                            the aria-label keeps it readable without the tip. */}
                        <Tooltip.Trigger
                          aria-label={skill}
                          className="skill-tile"
                          style={
                            color ? ({ '--logo': color } as CSSProperties) : undefined
                          }
                        >
                          {logo ? (
                            <svg viewBox="0 0 24 24" aria-hidden fill="currentColor">
                              <path d={logo.path} />
                            </svg>
                          ) : (
                            <group.icon
                              aria-hidden
                              weight="duotone"
                              className="text-brand"
                            />
                          )}
                        </Tooltip.Trigger>
                        <Tooltip.Portal>
                          <Tooltip.Positioner sideOffset={8}>
                            <Tooltip.Popup className="skill-tip">{skill}</Tooltip.Popup>
                          </Tooltip.Positioner>
                        </Tooltip.Portal>
                      </Tooltip.Root>
                    </m.li>
                  )
                })}
              </AnimatePresence>
            </m.ul>
          </Tooltip.Provider>
        )}
      </LayoutGroup>

      {/* Secondary skills: real experience, but not the current focus - so
          they sit outside the filter, which is "what I work with now". */}
      <dl className="reveal text-muted-foreground mt-10 space-y-2 text-sm">
        <div className="flex flex-wrap gap-x-2">
          <dt>Where I started:</dt>
          <dd className="font-mono">{earlierSkills.join(' · ')}</dd>
        </div>
        <div className="flex flex-wrap gap-x-2">
          <dt>Also experienced in:</dt>
          <dd className="font-mono">{otherSkills.join(' · ')}</dd>
        </div>
      </dl>
    </Section>
  )
}
