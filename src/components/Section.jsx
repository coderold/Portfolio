import { Reveal } from './motion/Reveal.jsx'

/**
 * Section shell: consistent anchor target, mono kicker, title,
 * and deliberate width/padding variation per section kind.
 *
 * width: 'prose' (max-w-3xl) | 'wide' (max-w-5xl) | 'grid' (max-w-6xl)
 * pad:   'lg' (py-16) | 'md' (py-12)
 */
export function Section({ id, kicker, title, lead, width = 'wide', pad = 'lg', children }) {
  const widthClass = {
    prose: 'max-w-3xl',
    wide: 'max-w-5xl',
    grid: 'max-w-6xl',
  }[width]

  const padClass = pad === 'md' ? 'py-10 sm:py-12' : 'py-12 sm:py-16'

  return (
    <section id={id} className={padClass}>
      <div className={`mx-auto px-5 sm:px-8 ${widthClass}`}>
        <Reveal>
          <p className="font-mono text-xs tracking-[0.2em] text-accent mb-2">
            {kicker}
          </p>
          <h2 className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-fg mb-3">
            {title}
          </h2>
          {lead ? <p className="text-muted max-w-prose mb-6 sm:mb-8">{lead}</p> : <div className="mb-6 sm:mb-8" />}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

export default Section
