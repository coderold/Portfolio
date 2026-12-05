import fallback from './github-fallback.js'

/**
 * Returns the GitHub snapshot to render.
 *
 * 1. `src/data/github-snapshot.json` — written by `scripts/fetch-github.js`
 *    (Task 6) at build time. `import.meta.glob` only includes the file when
 *    it exists on disk, so a missing snapshot never breaks the build.
 * 2. `src/data/github-fallback.js` — committed data so the site always has
 *    something real to show, even if the API was unreachable at build time.
 */

const snapshots = import.meta.glob('./github-snapshot.json', {
  eager: false,
  import: 'default',
})

async function loadSnapshot() {
  const loader = snapshots['./github-snapshot.json']
  if (loader) {
    try {
      const fresh = await loader()
      if (fresh?.repos?.length) {
        return { ...fallback, ...fresh, isFallback: false }
      }
    } catch {
      // corrupt/unreadable snapshot — fall through to fallback
    }
  }
  return fallback
}

let cached = null

export async function getSnapshot() {
  if (!cached) {
    cached = await loadSnapshot()
  }
  return cached
}

export default getSnapshot
