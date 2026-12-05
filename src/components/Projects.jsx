import { ExternalLink, GitBranch, ArrowUpRight } from 'lucide-react'
import { Section } from './Section.jsx'
import { Reveal } from './motion/Reveal.jsx'
import { staggerStep, fadeScale, slideLeft, slideRight } from './motion/motion-presets.js'
import { motion } from 'framer-motion'
import { flagshipProject, featuredProjects } from '../data/curated-projects.js'

function TechTags({ tech }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tech.map((t) => (
        <li
          key={t}
          className="border px-2 py-0.5 text-[11px]"
          style={{
            fontFamily: 'var(--font-mono)',
            borderColor: 'rgba(244,242,236,0.15)',
            color: '#8A877D',
            backgroundColor: 'transparent',
            borderRadius: 0,
          }}
        >
          {t}
        </li>
      ))}
    </ul>
  )
}

function Flagship() {
  const p = flagshipProject
  return (
    <motion.article
      {...fadeScale}
      whileHover={{ y: -4, scale: 1.005 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden border p-5 sm:p-8"
      style={{ borderColor: 'rgba(194,65,12,0.3)', backgroundColor: 'rgba(194,65,12,0.08)' }}
    >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-6 select-none font-bold leading-none sm:-top-7"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '6.5rem',
            color: 'rgba(194,65,12,0.06)',
          }}
        >
          EoB
        </span>

        <div className="relative">
          <div className="flex flex-wrap items-center gap-3">
            <h3
              className="text-2xl font-bold sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)', color: '#F4F2EC' }}
            >
              {p.title}
            </h3>
            <span
              className="border px-2 py-0.5 text-[11px] tracking-wide"
              style={{
                fontFamily: 'var(--font-mono)',
                borderColor: '#C2410C',
                color: '#C2410C',
                borderRadius: 0,
              }}
            >
              FLAGSHIP · THESIS &rarr; STARTUP
            </span>
          </div>
          <p
            className="mt-2 text-sm"
            style={{ fontFamily: 'var(--font-sans)', color: '#C2410C' }}
          >
            {p.role}
          </p>
          <p
            className="mt-4 max-w-3xl"
            style={{ color: '#8A877D', fontFamily: 'var(--font-sans)' }}
          >
            {p.description}
          </p>

          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {p.highlights.map((h, i) => (
              <Reveal as="li" key={h} delay={staggerStep(i, 0.04)} y={8} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0" style={{ backgroundColor: '#C2410C' }} />
                <span className="text-sm" style={{ color: '#F4F2EC' }}>{h}</span>
              </Reveal>
            ))}
          </ul>

          <div className="mt-6">
            <TechTags tech={p.tech} />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={p.links.site}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border px-4 py-2.5 text-sm transition-colors duration-150"
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 400,
                borderColor: 'rgba(244,242,236,0.2)',
                color: '#F4F2EC',
                borderRadius: 0,
              }}
            >
              projectechoes.studio <ExternalLink size={14} />
            </a>
            <a
              href={p.links.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border px-4 py-2.5 text-sm transition-colors duration-150"
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 400,
                borderColor: 'rgba(244,242,236,0.15)',
                color: '#8A877D',
                borderRadius: 0,
              }}
            >
              <GitBranch size={14} /> repo
            </a>
          </div>
        </div>
      </motion.article>
  )
}

function ProjectCard({ p, i }) {
  const animation = i % 2 === 0 ? slideLeft : slideRight
  return (
    <motion.article
      {...animation}
      transition={{ ...animation.transition, delay: staggerStep(i, 0.1) }}
      whileHover={{ y: -3, scale: 1.01 }}
      className="group flex h-full flex-col border p-5 transition-colors duration-150"
      style={{ borderColor: 'rgba(244,242,236,0.1)', backgroundColor: '#1a1a19' }}
    >
        <div className="flex items-start justify-between gap-3">
          <h3
            className="min-w-0 text-lg font-bold"
            style={{ fontFamily: 'var(--font-display)', color: '#F4F2EC' }}
          >
            {p.title}
          </h3>
          <div className="flex shrink-0 gap-1">
            {p.links.repo && (
              <a
                href={p.links.repo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${p.title} repository`}
                className="p-2 transition-colors duration-150"
                style={{ color: '#8A877D' }}
              >
                <GitBranch size={16} />
              </a>
            )}
            {p.links.live && (
              <a
                href={p.links.live}
                target="_blank"
                rel="noreferrer"
                aria-label={`${p.title} live site`}
                className="p-2 transition-colors duration-150"
                style={{ color: '#8A877D' }}
              >
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>

        <p
          className="mt-1 text-xs"
          style={{ fontFamily: 'var(--font-sans)', color: '#C2410C' }}
        >
          {p.tagline}
        </p>
        <p
          className="mt-3 flex-1 text-sm"
          style={{ color: '#8A877D', fontFamily: 'var(--font-sans)' }}
        >
          {p.description}
        </p>

        <div className="mt-4">
          <TechTags tech={p.tech} />
        </div>
      </motion.article>
  )
}

export function Projects() {
  return (
    <Section
      id="projects"
      kicker="// PROJECTS"
      title="Projects"
      lead="A multiplayer BaaS, an auth backend for Unity, and everything between — desktop to mobile to horror."
      width="grid"
      dark
    >
      <Flagship />

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {featuredProjects.slice(0, 2).map((p, i) => (
          <ProjectCard key={p.id} p={p} i={i} />
        ))}
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3 md:[&>*:last-child]:col-span-2 lg:[&>*:last-child]:col-span-1">
        {featuredProjects.slice(2).map((p, i) => (
          <ProjectCard key={p.id} p={p} i={i} />
        ))}
      </div>
    </Section>
  )
}

export default Projects
