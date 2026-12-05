import { profile } from '../data/profile.js'

export function Hero() {
  return (
    <div id="top" className="relative bg-[#EDEAE3]" style={{ paddingTop: '56px' }}>
      {/* Desktop: full viewport height layout */}
      <div className="hidden lg:flex lg:flex-col" style={{ height: 'calc(100dvh - 56px)', minHeight: 'calc(100vh - 56px)' }}>
        <div className="relative w-full flex-1 min-h-0">
          {/* Photo: right 55%, full height */}
          <div className="absolute top-0 right-0 h-full" style={{ width: '55%' }}>
            <img
              src={profile.avatarUrl}
              alt="Matthew Molina"
              className="w-full h-full object-cover"
              style={{ objectPosition: '50% 18%', filter: 'grayscale(1) contrast(1.25) brightness(1.05)' }}
            />
          </div>

          {/* Name: absolute bottom-left */}
          <div
            className="absolute bottom-0 left-0 z-10 select-none"
            style={{
              paddingLeft: '32px',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(64px, 10.5vw, 160px)',
              letterSpacing: '-0.04em',
              color: '#C2410C',
              textTransform: 'uppercase',
              lineHeight: '0.82',
            }}
          >
            <div>MATTHEW</div>
            <div>MOLINA</div>
          </div>
        </div>

        <div
          className="flex items-center justify-between gap-4 shrink-0"
          style={{ padding: '14px 32px' }}
        >
          <div className="flex items-center gap-5">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 transition-colors duration-150 hover:text-[#C2410C]"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '13px', color: '#141413' }}
            >
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 transition-colors duration-150 hover:text-[#C2410C]"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '13px', color: '#141413' }}
            >
              LinkedIn
            </a>
          </div>

          <div className="text-right">
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '13px', color: '#C2410C' }}>
              // Fullstack .NET Developer
            </p>
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '12px', color: '#8A877D', marginTop: '1px' }}>
              Building systems. Shipping features. Solving problems.
            </p>
          </div>
        </div>
      </div>

      {/* Mobile: compositional layout with photo as background element */}
      <div className="lg:hidden relative overflow-hidden">
        {/* Background photo with fade and low opacity */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: 0.12,
            background: `linear-gradient(to bottom, rgba(237, 234, 227, 0) 0%, rgba(237, 234, 227, 0.4) 40%, rgba(237, 234, 227, 1) 100%)`
          }}
        >
          <img
            src={profile.avatarUrl}
            alt=""
            className="w-full h-full object-cover"
            style={{ 
              objectPosition: '50% 20%', 
              filter: 'grayscale(1) contrast(1.1)',
              transform: 'scale(1.1)'
            }}
          />
        </div>

        {/* Content foreground */}
        <div className="relative z-10 px-5 py-8">
          {/* Name typography - the main focus */}
          <h1
            className="select-none"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(52px, 15vw, 80px)',
              letterSpacing: '-0.04em',
              color: '#C2410C',
              textTransform: 'uppercase',
              lineHeight: '0.82',
              textShadow: '0 2px 20px rgba(237, 234, 227, 0.8)'
            }}
          >
            <div>MATTHEW</div>
            <div>MOLINA</div>
          </h1>

          {/* Role and tagline */}
          <div className="mt-6 max-w-xs">
            <p 
              style={{ 
                fontFamily: 'var(--font-sans)', 
                fontWeight: 600, 
                fontSize: '14px', 
                color: '#141413',
                letterSpacing: '0.01em'
              }}
            >
              // Fullstack .NET Developer
            </p>
            <p 
              className="mt-2"
              style={{ 
                fontFamily: 'var(--font-sans)', 
                fontWeight: 400, 
                fontSize: '14px', 
                color: '#8A877D', 
                lineHeight: 1.5 
              }}
            >
              Building systems. Shipping features. Solving problems.
            </p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-5 mt-6">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 transition-colors duration-150 hover:text-[#C2410C]"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '13px', color: '#141413' }}
            >
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 transition-colors duration-150 hover:text-[#C2410C]"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '13px', color: '#141413' }}
            >
              LinkedIn
            </a>
          </div>

          {/* Accent element */}
          <div 
            className="mt-8 h-1 bg-[#C2410C]"
            style={{ width: '80px', opacity: 0.6 }}
          />
        </div>
      </div>
    </div>
  )
}

export default Hero
