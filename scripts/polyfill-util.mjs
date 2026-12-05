export * from 'node:util'

// --- Node 20.12+/21.7+/23+ APIs Vite uses, minimal implementations ---

// Node 21+: "util.styleText" — passthrough.
export function styleText(format, input) {
  return String(input)
}

// Node 20.12+: parse env vars with a prefix into an object.
export function parseEnv(prefix) {
  const out = {}
  const p = prefix.endsWith('_') ? prefix : prefix + '_'
  for (const [key, value] of Object.entries(process.env)) {
    if (key.startsWith(p)) {
      const sub = key.slice(p.length).replace(/_([a-z])/g, (_, c) => c.toUpperCase())
      out[sub] = value
    } else if (key === prefix) {
      out.self = value
    }
  }
  return out
}

// Node 21+: environment snapshot object.
export function getEnvironmentData(name) {
  return parseEnv(name ?? '')
}

export default (await import('node:util')).default
