#!/usr/bin/env node
/**
 * Fetches GitHub profile + repos for coderold and writes
 * src/data/github-snapshot.json, consumed by the Activity section.
 *
 * Runs as part of `npm run build` (and manually via
 * `npm run fetch:github`). On network/API failure the site falls
 * back to the committed data (src/data/github-fallback.js), so a
 * failed fetch never breaks the build.
 */

import { writeFile } from 'node:fs/promises'
import { setTimeout as delay } from 'node:timers/promises'

const USER = 'coderold'
const OUT = 'src/data/github-snapshot.json'

async function getJSON(url, tries = 3) {
  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'mattdevfx-portfolio-fetch',
        },
      })
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
      return await res.json()
    } catch (err) {
      if (attempt === tries) throw err
      await delay(500 * attempt)
    }
  }
}

const isoDay = () => new Date().toISOString().slice(0, 10)

try {
  const [user, repos] = await Promise.all([
    getJSON(`https://api.github.com/users/${USER}`),
    getJSON(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=100`),
  ])

  const publicRepos = repos.filter((r) => !r.fork)

  const trimmed = publicRepos
    .filter((r) => r.description)
    .map((r) => ({
      name: r.name,
      description: r.description,
      language: r.language,
      url: r.html_url,
      stars: r.stargazers_count,
      pushedAt: r.pushed_at,
      homepage: r.homepage || null,
    }))
    .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt))

  const counts = {}
  for (const r of publicRepos) {
    if (r.language) counts[r.language] = (counts[r.language] || 0) + 1
  }
  const languages = Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)

  const snapshot = {
    fetchedAt: isoDay(),
    isFallback: false,
    profile: {
      handle: user.login,
      publicRepos: publicRepos.length,
      followers: user.followers,
      avatarUrl: user.avatar_url,
    },
    repos: trimmed,
    languages,
  }

  await writeFile(OUT, JSON.stringify(snapshot, null, 2) + '\n', 'utf8')
  console.log(`✓ snapshot written: ${trimmed.length} repos, ${languages.length} languages, as of ${snapshot.fetchedAt}`)
} catch (err) {
  console.warn(`⚠ GitHub fetch failed (${err.message}) — keeping existing snapshot/fallback.`)
  process.exitCode = 0 // deliberate: never fail the build over this
}
