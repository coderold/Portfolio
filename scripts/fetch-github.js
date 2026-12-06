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

// Optional: set GITHUB_TOKEN in your environment (or CI secrets) to raise
// the API rate limit from 60 to 5,000 requests/hr and avoid commit-count
// calls returning 0 when the unauthenticated quota is exhausted.
const TOKEN = process.env.GITHUB_TOKEN
const BASE_HEADERS = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'mattdevfx-portfolio-fetch',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
}

async function getJSON(url, tries = 3) {
  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: BASE_HEADERS,
      })
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
      return await res.json()
    } catch (err) {
      if (attempt === tries) throw err
      await delay(500 * attempt)
    }
  }
}

/**
 * Returns the total commit count for a repo by requesting only 1 commit
 * and parsing the last page number from the Link header.
 * Falls back to 0 on any error (rate limit, empty repo, etc).
 */
async function getCommitCount(repoName) {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${USER}/${repoName}/commits?per_page=1`,
      { headers: BASE_HEADERS },
    )
    if (!res.ok) return 0
    const link = res.headers.get('link') ?? ''
    // Link: <...page=42>; rel="last"
    const match = link.match(/[?&]page=(\d+)>;\s*rel="last"/)
    if (match) return parseInt(match[1], 10)
    // No Link header = only 1 page, so count the items returned
    const data = await res.json()
    return Array.isArray(data) ? data.length : 0
  } catch {
    return 0
  }
}

/**
 * Returns contributions in the last year via the GraphQL API.
 * This matches the "X contributions in the last year" number on your GitHub profile.
 * Requires GITHUB_TOKEN — returns null if the token is absent or the query fails.
 */
async function getYearContributions() {
  if (!TOKEN) return null
  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
          }
        }
      }
    }
  `
  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { ...BASE_HEADERS, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables: { login: USER } }),
    })
    if (!res.ok) return null
    const json = await res.json()
    return json?.data?.user?.contributionsCollection?.contributionCalendar?.totalContributions ?? null
  } catch {
    return null
  }
}

const isoDay = () => new Date().toISOString().slice(0, 10)

try {
  const [user, repos, yearContributions] = await Promise.all([
    getJSON(`https://api.github.com/users/${USER}`),
    getJSON(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=100`),
    getYearContributions(),
  ])

  const publicRepos = repos.filter((r) => !r.fork)

  // Fetch commit counts in parallel — one HEAD request per repo,
  // reads the Link header's last page number. Runs concurrently but
  // batched at 10 to stay well under the 60 req/hr unauthenticated limit.
  const BATCH = 10
  let totalCommits = 0
  for (let i = 0; i < publicRepos.length; i += BATCH) {
    const batch = publicRepos.slice(i, i + BATCH)
    const counts = await Promise.all(batch.map((r) => getCommitCount(r.name)))
    totalCommits += counts.reduce((a, b) => a + b, 0)
  }
  console.log(`  commit total: ${totalCommits} across ${publicRepos.length} repos`)
  if (yearContributions !== null) {
    console.log(`  contributions last year: ${yearContributions}`)
  }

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
      totalCommits,
      ...(yearContributions !== null ? { yearContributions } : {}),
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
