/**
 * Skills as a filterable cloud.
 *
 * - The selected-filter pill is one element with a layoutId: it slides from
 *   button to button rather than blinking.
 * - Chips have `layout`: when the filter changes, the ones that stay glide
 *   to their new positions (FLIP, transform-only - no layout thrash), while
 *   AnimatePresence mode="popLayout" pops leaving chips out of the flow at
 *   once, so the survivors move in the same frame instead of waiting.
 * - LayoutGroup scopes the layoutIds to this section.
 */
import { useState, type CSSProperties } from 'react'
import { Tooltip } from '@base-ui/react/tooltip'
import { AnimatePresence, LayoutGroup, m } from 'motion/react'
import { earlierSkills, otherSkills, skillGroups } from '@/data/profile'
import { brandColor, skillIcons } from '@/data/skillIcons'
import { springUi } from '@/motion/presets'
import { Section } from '@/sections/Section'

const ALL = 'All'
const allSkills = skillGroups.flatMap((group) =>
  group.skills.map((skill) => ({ skill, group })),
)

export function Skills() {
  const [filter, setFilter] = useState<string>(ALL)
  const selected = skillGroups.find((g) => g.title === filter)
  const visible = selected ? allSkills.filter((s) => s.group === selected) : allSkills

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
                onClick={() => setFilter(title)}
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
        <div className="mt-5 min-h-6" aria-live="polite">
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

        {/* One provider: after the first tooltip opens, moving along the
            row shows the next name at once instead of waiting again. */}
        <Tooltip.Provider delay={150} closeDelay={0}>
          <m.ul layout className="mt-4 flex flex-wrap gap-2.5">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map(({ skill, group }) => {
                const logo = skillIcons[skill]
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
                          logo && brandColor(logo)
                            ? ({ '--logo': brandColor(logo) } as CSSProperties)
                            : undefined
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
