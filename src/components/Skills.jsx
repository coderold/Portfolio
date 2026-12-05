import { Section } from './Section.jsx'
import { Reveal } from './motion/Reveal.jsx'
import { staggerStep, cardHover } from './motion/motion-presets.js'
import { motion } from 'framer-motion'
import { skillGroups } from '../data/skills.js'

function SkillChip({ name, context, accent }) {
  return (
    <span
      className={`inline-flex max-w-full flex-wrap items-baseline gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs transition-colors duration-150 sm:gap-2 sm:px-3 sm:py-1.5 sm:text-sm ${
        accent
          ? 'border-accent/40 bg-accent/[0.06] text-accent hover:bg-accent/15'
          : 'border-line bg-surface text-fg hover:border-line-strong'
      }`}
    >
      {name}
      {context && <span className="text-[10px] text-faint">{context}</span>}
    </span>
  )
}

export function Skills() {
  const core = skillGroups.find((g) => g.weight === 'core')
  const rest = skillGroups.filter((g) => g.weight !== 'core')

  return (
    <Section
      id="skills"
      kicker="02 · stack"
      title="Skills"
      lead="The .NET track is the career — everything else is range."
      width="grid"
      pad="md"
    >
      {/* Dominant panel: the .NET track gets the big surface */}
      <Reveal>
        <motion.div
          {...cardHover}
          className="rounded-lg border border-accent/30 bg-gradient-to-b from-accent/[0.06] to-transparent p-5 sm:p-6"
        >
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <h3 className="font-mono text-lg font-bold text-fg">
              {core.label}
            </h3>
            <span className="font-mono text-xs tracking-[0.15em] text-accent shrink-0">
              CORE TRACK
            </span>
          </div>
          <p className="mt-2 max-w-prose text-sm text-muted">{core.blurb}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {core.skills.map((s, i) => (
              <Reveal key={s.name} delay={staggerStep(i, 0.04)} y={8}>
                <SkillChip {...s} accent />
              </Reveal>
            ))}
          </div>
        </motion.div>
      </Reveal>

      {/* Remaining groups: responsive 2-column grid on md+ */}
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {rest.map((group, gi) => (
          <Reveal
            key={group.id}
            delay={staggerStep(gi)}
            className="h-full"
          >
            <div className="h-full rounded-lg border border-line bg-surface p-4 transition-colors duration-150 hover:border-line-strong sm:p-5">
              <h3 className="font-mono text-sm font-bold tracking-wide text-fg">
                {group.label}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.skills.map((s) => (
                  <SkillChip key={s.name} {...s} />
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export default Skills
