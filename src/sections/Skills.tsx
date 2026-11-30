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
import { useState } from 'react'
import { AnimatePresence, LayoutGroup, m } from 'motion/react'
import { earlierSkills, otherSkills, skillGroups } from '@/data/profile'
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

        <m.ul layout className="mt-4 flex flex-wrap gap-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map(({ skill, group }) => (
              <m.li
                key={`${group.title}:${skill}`}
                layout
                className="skill-chip"
                initial={{ opacity: 0, scale: 0.6, filter: 'blur(4px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.6, filter: 'blur(4px)' }}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              >
                <group.icon aria-hidden weight="duotone" />
                {skill}
              </m.li>
            ))}
          </AnimatePresence>
        </m.ul>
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
