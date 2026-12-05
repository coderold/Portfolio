import { Section } from './Section.jsx'
import { Reveal } from './motion/Reveal.jsx'
import { staggerStep, fadeScale } from './motion/motion-presets.js'
import { motion } from 'framer-motion'
import { skillGroups } from '../data/skills.js'

function SkillChip({ name, context, accent }) {
  return (
    <span
      className={`inline-flex max-w-full flex-wrap items-baseline gap-1.5 border px-2.5 py-1 text-xs transition-colors duration-150 sm:gap-2 sm:px-3 sm:py-1.5 sm:text-sm`}
      style={{
        borderColor: accent ? 'rgba(194,65,12,0.4)' : 'rgba(244,242,236,0.15)',
        color: accent ? '#C2410C' : '#F4F2EC',
        backgroundColor: accent ? 'rgba(194,65,12,0.08)' : 'transparent',
        fontFamily: 'var(--font-mono)',
        borderRadius: 0,
      }}
    >
      {name}
      {context && (
        <span style={{ fontSize: '10px', color: '#8A877D' }}>{context}</span>
      )}
    </span>
  )
}

export function Skills() {
  const core = skillGroups.find((g) => g.weight === 'core')
  const rest = skillGroups.filter((g) => g.weight !== 'core')

  return (
    <Section
      id="skills"
      kicker="// SKILLS"
      title="Stack"
      lead="The .NET track is the career — everything else is range."
      width="grid"
      pad="md"
      dark
      alt
    >
      {/* Core track panel */}
      <motion.div
        {...fadeScale}
        whileHover={{ y: -3, scale: 1.005 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="border p-5 sm:p-6"
        style={{ borderColor: 'rgba(244,242,236,0.1)', backgroundColor: 'rgba(194,65,12,0.08)' }}
      >
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <h3
              className="text-lg font-bold"
              style={{ fontFamily: 'var(--font-display)', color: '#F4F2EC' }}
            >
              {core.label}
            </h3>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 500,
                fontSize: '11px',
                letterSpacing: '0.15em',
                color: '#C2410C',
              }}
            >
              CORE TRACK
            </span>
          </div>
          <p
            className="mt-2 max-w-prose text-sm"
            style={{ color: '#8A877D', fontFamily: 'var(--font-sans)' }}
          >
            {core.blurb}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {core.skills.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: staggerStep(i, 0.06), ease: [0.22, 1, 0.36, 1] }}
              >
                <SkillChip {...s} accent />
              </motion.div>
            ))}
          </div>
        </motion.div>

      {/* Remaining groups */}
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {rest.map((group, gi) => (
          <Reveal key={group.id} delay={staggerStep(gi)} className="h-full">
            <div
              className="h-full border p-4 transition-colors duration-150 sm:p-5"
              style={{ borderColor: 'rgba(244,242,236,0.1)', backgroundColor: '#1a1a19' }}
            >
              <h3
                className="text-sm font-bold tracking-wide"
                style={{ fontFamily: 'var(--font-display)', color: '#F4F2EC' }}
              >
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
