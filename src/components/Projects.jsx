import { ExternalLink, GitBranch, ArrowUpRight } from 'lucide-react'
import { Section } from './Section.jsx'
import { Reveal } from './motion/Reveal.jsx'
import { staggerStep } from './motion/motion-presets.js'
import { motion } from 'framer-motion'
import { flagshipProject, featuredProjects } from '../data/curated-projects.js'

const accentMap = {
  amber: 'text-amber border-amber/40',
  emerald: 'text-[#4ade80] border-[#4ade80]/40',
  sky: 'text-[#5ec8f2] border-[#5ec8f2]/40',
  rose: 'text-[#f2708f] border-[#f2708f]/40',
  violet: 'text-[#b49cf2] border-[#b49cf2]/40',
  orange: 'text-[#f0954a] border-[#f0954a]/40',
}

function TechTags({ tech, accent }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tech.map((t) => (
        <li
          key={t}
          className={`rounded-sm border bg-surface px-2 py-0.5 font-mono text-[11px] ${
            accentMap[accent] ?? 'text-muted border-line'
          }`}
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
    <Reveal>
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-lg border border-amber/30 bg-gradient-to-b from-amber/[0.05] to-transparent p-5 sm:p-8"
      >
        {/* oversized watermark for depth, purely decorative */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-6 select-none font-mono text-[6.5rem] font-bold leading-none text-amber/[0.06] sm:-top-7 sm:text-[11rem]"
        >
          EoB
        </span>

        <div className="relative">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-mono text-2xl font-bold text-fg sm:text-3xl">
              {p.title}
            </h3>
            <span className="rounded-sm border border-amber/40 px-2 py-0.5 font-mono text-[11px] tracking-wide text-amber">
              FLAGSHIP · THESIS → STARTUP
            </span>
          </div>
          <p className="mt-2 font-mono text-sm text-amber">{p.role}</p>
          <p className="mt-4 max-w-3xl text-muted">{p.description}</p>

          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {p.highlights.map((h, i) => (
              <Reveal as="li" key={h} delay={staggerStep(i, 0.04)} y={8} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                <span className="text-sm text-fg/90">{h}</span>
              </Reveal>
            ))}
          </ul>

          <div className="mt-6">
            <TechTags tech={p.tech} accent="amber" />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={p.links.site}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-amber/50 bg-amber/10 px-4 py-2.5 font-mono text-sm text-amber transition-colors duration-150 hover:bg-amber/20"
            >
              projectechoes.studio <ExternalLink size={14} />
            </a>
            <a
              href={p.links.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line-strong px-4 py-2.5 font-mono text-sm text-muted transition-colors duration-150 hover:border-fg hover:text-fg"
            >
              <GitBranch size={14} /> repo
            </a>
          </div>
        </div>
      </motion.article>
    </Reveal>
  )
}

function ProjectCard({ p, i }) {
  return (
    <Reveal delay={staggerStep(i)} className="h-full">
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        className="group flex h-full flex-col rounded-lg border border-line bg-surface p-5 transition-colors duration-150 hover:border-line-strong"
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 font-mono text-lg font-bold text-fg">{p.title}</h3>
          <div className="flex shrink-0 gap-1">
            {p.links.repo && (
              <a
                href={p.links.repo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${p.title} repository`}
                className="rounded-md p-2 text-faint transition-colors duration-150 hover:text-accent"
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
                className="rounded-md p-2 text-faint transition-colors duration-150 hover:text-accent"
              >
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>

        <p className="mt-1 font-mono text-xs text-accent">{p.tagline}</p>
        <p className="mt-3 flex-1 text-sm text-muted">{p.description}</p>

        <div className="mt-4">
          <TechTags tech={p.tech} />
        </div>
      </motion.article>
    </Reveal>
  )
}

export function Projects() {
  return (
    <Section
      id="projects"
      kicker="03 · shipped"
      title="Projects"
      lead="A multiplayer BaaS, an auth backend for Unity, and everything between — desktop to mobile to horror."
      width="grid"
    >
      <Flagship />

      {/* 1 col mobile, 2 col tablet, 2-up + 3-up mosaic on desktop */}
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
