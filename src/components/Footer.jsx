import { profile } from '../data/profile.js'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 sm:flex-row sm:px-8">
        <p className="font-mono text-xs text-faint">
          © {new Date().getFullYear()} {profile.name} · {profile.domain}
        </p>
        <p className="font-mono text-xs text-faint">
          built with react + vite · deployed on vercel
        </p>
      </div>
    </footer>
  )
}

export default Footer
