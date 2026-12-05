import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { GitFork, Star, ArrowUpRight } from 'lucide-react'
import { Section } from './Section.jsx'
import { Reveal } from './motion/Reveal.jsx'
import { staggerStep } from './motion/motion-presets.js'
import { getSnapshot } from '../data/get-snapshot.js'
import { profile } from '../data/profile.js'

const LANG_COLORS = {
  'C#': '#C2410C',
  'C# ': '#C2410C',
  TypeScript: '#5ec8f2',
  JavaScript: '#f0d95c',
  Kotlin: '#c4b5fd',
  Dart: '#5cc8f0',
  Java: '#f0954a',
  'C++': '#f2708f',
  HTML: '#e07a5f',
  CSS: '#a0a0b5',
  Batchfile: '#7ec8e3',
  'Wolfram Language': '#f05cd0',
  Mathematica: '#f05cd0',
}

const langColor = (name) => LANG_COLORS[name] ?? '#8A877D'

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
        <span
          className="w-20 shrink-0 truncate text-xs sm:w-28"
          style={{ fontFamily: 'var(--font-mono)', color: '#8A877D' }}
          title={entry.name}
        >
          {entry.name}
        </span>
        <div
          className="h-1.5 flex-1 overflow-hidden"
          style={{ backgroundColor: 'rgba(244,242,236,0.1)' }}
          role="meter"
          aria-valuenow={entry.count}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-label={`${entry.name}: ${entry.count} of ${total} repos`}
        >
          <motion.div
            className="h-full"
            style={{ background: langColor(entry.name) }}
            initial={reduce ? false : { width: 0 }}
            whileInView={{ width: `${pct}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 * i, ease: 'easeOut' }}
          />
        </div>
        <span
          className="w-8 shrink-0 text-right text-xs"
          style={{ fontFamily: 'var(--font-mono)', color: '#8A877D' }}
        >
          {entry.count}
        </span>
      </div>
    </Reveal>
  )
}

function RepoRow({ repo, i }) {
  return (
    <Reveal as="li" delay={staggerStep(i, 0.08)} className="min-w-0" y={15}>
      <a
        href={repo.url}
        target="_blank"
        rel="noreferrer"
        className="group flex w-full min-w-0 items-start gap-3 overflow-hidden border px-4 py-3 transition-all duration-200 hover:border-[#C2410C]/30"
        style={{ borderColor: 'rgba(244,242,236,0.1)', backgroundColor: '#1a1a19' }}
      >
        <span
          aria-hidden="true"
          className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ background: langColor(repo.language) }}
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
            <span
              className="min-w-0 break-words text-sm font-bold transition-colors duration-150 group-hover:text-[#C2410C]"
              style={{ fontFamily: 'var(--font-mono)', color: '#F4F2EC' }}
            >
              {repo.name}
            </span>
            <span
              className="shrink-0 text-[11px]"
              style={{ fontFamily: 'var(--font-mono)', color: '#8A877D' }}
            >
              pushed {timeAgo(repo.pushedAt)}
            </span>
          </div>
          <p
            className="mt-0.5 line-clamp-2 text-xs sm:mt-0 sm:line-clamp-1"
            style={{ color: '#8A877D', fontFamily: 'var(--font-sans)' }}
            title={repo.description}
          >
            {repo.description}
          </p>
        </div>
        <ArrowUpRight
          size={14}
          className="mt-1 shrink-0 opacity-60 transition-opacity duration-150 sm:opacity-0 sm:group-hover:opacity-100"
          style={{ color: '#8A877D' }}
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
      kicker="// ACTIVITY"
      title="GitHub Activity"
      lead="Straight from the API at build time — what's actually being pushed."
      width="wide"
      pad="md"
      dark
      alt
    >
      {!snapshot ? (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]" aria-hidden="true">
          <div className="min-w-0 space-y-2">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-14 animate-pulse border"
                style={{ borderColor: 'rgba(244,242,236,0.1)', backgroundColor: '#1a1a19' }}
              />
            ))}
          </div>
          <div
            className="h-60 min-w-0 animate-pulse border"
            style={{ borderColor: 'rgba(244,242,236,0.1)', backgroundColor: '#1a1a19' }}
          />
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
              className="mt-4 inline-flex items-center gap-2 text-xs transition-colors duration-150 hover:text-[#F4F2EC]"
              style={{ fontFamily: 'var(--font-mono)', color: '#C2410C' }}
            >
              <GitFork size={13} /> all repositories
              <ArrowUpRight size={13} />
            </a>
          </div>

          <div
            className="min-w-0 border p-4 sm:p-5"
            style={{ borderColor: 'rgba(244,242,236,0.1)', backgroundColor: '#1a1a19' }}
          >
            <h3
              className="flex items-center gap-2 text-sm font-bold"
              style={{ fontFamily: 'var(--font-sans)', color: '#F4F2EC' }}
            >
              <Star size={14} style={{ color: '#C2410C' }} /> language spread
            </h3>
            <p
              className="mt-1 text-[11px]"
              style={{ fontFamily: 'var(--font-mono)', color: '#8A877D' }}
            >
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
