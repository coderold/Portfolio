import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { GitFork, Star, ArrowUpRight } from 'lucide-react'
import { Section } from './Section.jsx'
import { Reveal } from './motion/Reveal.jsx'
import { staggerStep } from './motion/motion-presets.js'
import { getSnapshot } from '../data/get-snapshot.js'
import { profile } from '../data/profile.js'

const LANG_COLORS = {
  'C#': '#4ae07a',
  'C# ': '#4ae07a',
  TypeScript: '#5ec8f2',
  JavaScript: '#f0d95c',
  Kotlin: '#b49cf2',
  Dart: '#5cc8f0',
  Java: '#f0954a',
  'C++': '#f2708f',
  HTML: '#e07a5f',
  CSS: '#9aa89e',
  Batchfile: '#7ec8e3',
  'Wolfram Language': '#f05cd0',
  Mathematica: '#f05cd0',
}

const langColor = (name) => LANG_COLORS[name] ?? '#6d7a71'

function timeAgo(iso) {
  const days = Math.max(0, Math.round((Date.now() - new Date(iso)) / 86400000))
  if (days === 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 30) return `${days}d ago`
  const months = Math.round(days / 30)
  return months < 12 ? `${months}mo ago` : `${Math.round(months / 12)}y ago`
}

function LangRow({ entry, max, i, total }) {
  const reduce = useReducedMotion()
  const pct = (entry.count / max) * 100
  return (
    <Reveal as="div" delay={staggerStep(i, 0.04)} y={8}>
      <div className="flex items-center gap-3">
        <span className="w-20 shrink-0 truncate font-mono text-xs text-muted sm:w-28" title={entry.name}>
          {entry.name}
        </span>
        <div
          className="h-1.5 flex-1 overflow-hidden rounded-full bg-raised"
          role="meter"
          aria-valuenow={entry.count}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-label={`${entry.name}: ${entry.count} of ${total} repos`}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: langColor(entry.name) }}
            initial={reduce ? false : { width: 0 }}
            whileInView={{ width: `${pct}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 * i, ease: 'easeOut' }}
          />
        </div>
        <span className="w-8 shrink-0 text-right font-mono text-xs text-faint">
          {entry.count}
        </span>
      </div>
    </Reveal>
  )
}

function RepoRow({ repo, i }) {
  return (
    <Reveal as="li" delay={staggerStep(i)} className="min-w-0">
      <a
        href={repo.url}
        target="_blank"
        rel="noreferrer"
        className="group flex w-full min-w-0 items-start gap-3 overflow-hidden rounded-lg border border-line bg-surface px-4 py-3 transition-colors duration-150 hover:border-line-strong"
      >
        <span
          aria-hidden="true"
          className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ background: langColor(repo.language) }}
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
            <span className="min-w-0 break-words font-mono text-sm font-bold text-fg group-hover:text-accent transition-colors duration-150">
              {repo.name}
            </span>
            <span className="shrink-0 font-mono text-[11px] text-faint">
              pushed {timeAgo(repo.pushedAt)}
            </span>
          </div>
          <p className="mt-0.5 line-clamp-2 text-xs text-muted sm:mt-0 sm:line-clamp-1" title={repo.description}>
            {repo.description}
          </p>
        </div>
        <ArrowUpRight
          size={14}
          className="mt-1 shrink-0 text-faint opacity-60 transition-opacity duration-150 sm:opacity-0 sm:group-hover:opacity-100"
        />
      </a>
    </Reveal>
  )
}

export function Activity() {
  const [snapshot, setSnapshot] = useState(null)

  useEffect(() => {
    let cancelled = false
    getSnapshot().then((s) => {
      if (!cancelled) setSnapshot(s)
    })
    return () => {
      cancelled = true
    }
  }, [])

  const repos = snapshot?.repos?.slice(0, 6) ?? []
  const languages = snapshot?.languages?.slice(0, 6) ?? []
  const max = languages.length ? languages[0].count : 1
  const total = snapshot?.languages?.reduce((n, l) => n + l.count, 0) ?? 1

  return (
    <Section
      id="activity"
      kicker="04 · live"
      title="GitHub Activity"
      lead="Straight from the API at build time — what's actually being pushed."
      width="wide"
      pad="md"
    >
      {!snapshot ? (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]" aria-hidden="true">
          <div className="min-w-0 space-y-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-14 animate-pulse rounded-lg border border-line bg-surface" />
            ))}
          </div>
          <div className="h-60 min-w-0 animate-pulse rounded-lg border border-line bg-surface" />
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start">
          <div className="min-w-0">
            <ul className="grid grid-cols-1 gap-2">
              {repos.map((repo, i) => (
                <RepoRow key={repo.name} repo={repo} i={i} />
              ))}
            </ul>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-accent transition-colors duration-150 hover:text-fg"
            >
              <GitFork size={13} /> all repositories
              <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="min-w-0 rounded-lg border border-line bg-surface p-4 sm:p-5">
            <h3 className="flex items-center gap-2 font-mono text-sm font-bold text-fg">
              <Star size={14} className="text-accent" /> language spread
            </h3>
            <p className="mt-1 font-mono text-[11px] text-faint">
              by primary language · snapshot {snapshot.fetchedAt}
            </p>
            <div className="mt-4 grid gap-2.5">
              {languages.map((l, i) => (
                <LangRow key={l.name} entry={l} max={max} i={i} total={total} />
              ))}
            </div>
          </div>
        </div>
      )}
    </Section>
  )
}

export default Activity
