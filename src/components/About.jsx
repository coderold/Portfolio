import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { GraduationCap, Building2 } from 'lucide-react'
import { profile } from '../data/profile.js'
import { getSnapshot } from '../data/get-snapshot.js'
import { Section } from './Section.jsx'
import { Reveal } from './motion/Reveal.jsx'

function Counter({ value, suffix, label }) {
  const numRef = useRef(null)
  const inView = useInView(numRef, { once: true, margin: '-10% 0px' })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(() => (reduce ? value : 0))

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, value, {
      duration: 0.6,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, value, reduce])

  return (
    <div ref={numRef} className="min-w-0 border-l-2 border-accent/40 pl-3 sm:pl-4">
      <p className="font-mono text-2xl font-bold text-fg sm:text-3xl">
        {display}
        {suffix && <span className="text-accent">{suffix}</span>}
      </p>
      <p className="mt-1 font-mono text-[11px] leading-snug text-faint sm:text-xs">{label}</p>
    </div>
  )
}

export function About() {
  const [snapshot, setSnapshot] = useState(null)

  useEffect(() => {
    getSnapshot().then(setSnapshot)
  }, [])

  const stats = [
    {
      value: snapshot?.profile?.publicRepos ?? 38,
      suffix: '+',
      label: 'public repos shipped and tinkered',
    },
    {
      value: snapshot?.languages?.length ?? 12,
      suffix: '',
      label: 'languages in the toolbox',
    },
    {
      value: snapshot?.profile?.totalCommits ?? 400,
      suffix: '+',
      label: 'commits across all repos',
    },
    { value: 4, suffix: 'th yr', label: 'Computer Science, STI College' },
  ]

  return (
    <Section id="about" kicker="01 · whoami" title="About" width="prose">
      <div className="grid gap-4">
        {profile.about.map((para, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <p className="text-muted">{para}</p>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1} className="mt-8">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-lg border border-line bg-surface p-4">
            <GraduationCap size={18} className="mt-0.5 shrink-0 text-accent" />
            <div className="min-w-0 flex-1">
              <p className="font-mono text-sm text-fg">
                {profile.education.degree} · {profile.education.year}
              </p>
              <p className="text-xs text-faint">{profile.education.school}</p>
            </div>
          </div>
          <a
            href={profile.links.startup}
            target="_blank"
            rel="noreferrer"
            className="flex items-start gap-3 rounded-lg border border-line bg-surface p-4 transition-colors duration-150 hover:border-amber/60"
          >
            <Building2 size={18} className="mt-0.5 shrink-0 text-amber" />
            <div className="min-w-0 flex-1">
              <p className="break-words font-mono text-sm text-fg">
                Co-founder · projectechoes.studio
              </p>
              <p className="text-xs text-faint">
                Thesis-turned-startup: an MMORPG + multiplayer BaaS
              </p>
            </div>
          </a>
        </div>
      </Reveal>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
        {stats.map((s) => (
          <Counter key={s.label} {...s} />
        ))}
      </div>
    </Section>
  )
}

export default About
