import { Mail, Download, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Section } from './Section.jsx'
import { Reveal } from './motion/Reveal.jsx'
import { staggerStep } from './motion/motion-presets.js'
import { profile } from '../data/profile.js'

function GithubIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function LinkedinIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

const links = [
  {
    id: 'email',
    label: 'Email',
    value: profile.links.email,
    href: `mailto:${profile.links.email}`,
    icon: Mail,
    external: false,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'coderold',
    href: profile.links.github,
    icon: GithubIcon,
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'mattdevfx',
    href: `https://${profile.links.linkedin.replace(/^https?:\/\//, '')}`,
    icon: LinkedinIcon,
    external: true,
  },
]

function LinkCard({ link, delay }) {
  const Icon = link.icon
  return (
    <Reveal delay={delay}>
      <motion.a
        href={link.href}
        target={link.external ? '_blank' : undefined}
        rel={link.external ? 'noreferrer' : undefined}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        className="group flex w-full min-w-0 items-center gap-3 overflow-hidden border px-4 py-3.5 transition-colors duration-150 sm:gap-4 sm:px-5 sm:py-4"
        style={{ borderColor: 'rgba(244,242,236,0.1)', backgroundColor: '#1a1a19' }}
      >
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center border transition-colors duration-150 sm:h-10 sm:w-10"
          style={{ borderColor: 'rgba(244,242,236,0.15)', backgroundColor: 'transparent', color: '#F4F2EC' }}
        >
          <Icon size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <p
            className="text-xs"
            style={{ fontFamily: 'var(--font-sans)', color: '#8A877D' }}
          >
            {link.label}
          </p>
          <p
            className="break-all text-xs transition-colors duration-150 group-hover:text-[#C2410C] sm:truncate sm:text-sm"
            style={{ fontFamily: 'var(--font-mono)', color: '#F4F2EC' }}
          >
            {link.value}
          </p>
        </div>
        <ArrowUpRight
          size={14}
          className="ml-auto shrink-0 opacity-60 transition-opacity duration-150 sm:opacity-0 sm:group-hover:opacity-100"
          style={{ color: '#F4F2EC' }}
        />
      </motion.a>
    </Reveal>
  )
}

export function Contact() {
  return (
    <Section
      id="contact"
      kicker="// CONTACT"
      title="Get in touch"
      lead="Open to internships and junior fullstack .NET roles. Best way to reach me is email."
      width="prose"
      dark
    >
      <div className="grid gap-3 sm:grid-cols-1">
        {links.map((link, i) => (
          <LinkCard key={link.id} link={link} delay={staggerStep(i)} />
        ))}
      </div>

      <Reveal delay={0.15}>
        <div className="mt-4">
          <a
            href="/resume.pdf"
            download
            className="group flex w-full flex-wrap items-center justify-between gap-2 border px-4 py-3.5 text-xs transition-colors duration-150 hover:bg-[#141413] hover:text-[#EDEAE3] sm:px-5 sm:py-4 sm:text-sm"
            style={{
              fontFamily: 'var(--font-sans)',
              borderColor: '#141413',
              color: '#141413',
              borderRadius: 0,
            }}
          >
            <span className="inline-flex items-center gap-2.5 sm:gap-3">
              <Download size={16} className="shrink-0" />
              Download CV / Resume
            </span>
            <span
              className="text-xs transition-colors duration-150"
              style={{ fontFamily: 'var(--font-mono)', color: '#8A877D' }}
            >
              resume.pdf
            </span>
          </a>
        </div>
      </Reveal>
    </Section>
  )
}

export default Contact
