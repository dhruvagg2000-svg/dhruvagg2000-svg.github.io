import { useEffect, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, Compass, FolderOpen, Layers3, Linkedin, Menu, Moon, PenTool, Sparkles, Sun, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MotionToggle } from '../scene/Atmosphere'
import { navigation, profile, disciplines, publicAsset } from '../profile'

const strengthIcons = { layers: Layers3, design: PenTool, sparkles: Sparkles }

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Dhruv Aggarwal, home">
      <img className="brand-mark" src={publicAsset('media/da-monogram.png?v=gold')} width="44" height="34" alt="" />
      <span>Dhruv<span className="brand-second"> Aggarwal</span><span className="accent">.</span></span>
    </a>
  )
}

export function ExternalLink({ href, children, className, label }: {
  href: string; children: ReactNode; className?: string; label?: string
}) {
  return <a href={href} className={className} aria-label={label} target="_blank" rel="noopener noreferrer">{children}</a>
}

export function Header({ paused, toggleMotion }: { paused: boolean; toggleMotion: () => void }) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const current = document.documentElement.dataset.theme
    if (current === 'light') setTheme('light')
  }, [])

  useEffect(() => {
    const sections = ['home', ...navigation.map(({ id }) => id)].map(id => document.getElementById(id)).filter(element => element !== null)
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const visible = sections.findLast(element => element.getBoundingClientRect().top <= 135)
        const footerReached = window.scrollY > 400 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
        setActive(footerReached ? 'contact' : visible?.id ?? 'home')
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        document.getElementById('menu-toggle')?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    setTheme(next)
    try {
      localStorage.setItem('portfolio-theme', next)
    } catch {
      // The current session still supports changing themes.
    }
  }

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="shell header-inner flex items-center justify-between">
        <Brand />
        <nav id="main-nav" className={menuOpen ? 'nav is-open' : 'nav'} aria-label="Main navigation">
          {navigation.map(({ id, label }) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header-controls flex items-center">
          <MotionToggle paused={paused} onClick={toggleMotion} />
          <button className="icon-button" type="button" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} title={theme === 'dark' ? 'Light mode' : 'Dark mode'}>
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="button header-cta" href="#contact">Let’s talk <ArrowUpRight size={14} /></a>
          <button id="menu-toggle" className="icon-button menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-controls="main-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}

const taglines = ['AI Creative Technologist', 'AI Web & UI/UX Designer', 'Generative AI Designer']

function Tagline() {
  const [position, setPosition] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced !== false) return
    const interval = window.setInterval(() => setPosition(value => (value + 1) % taglines.length), 4800)
    return () => clearInterval(interval)
  }, [reduced])

  return (
    <div className="tagline">
      <span className="tagline-line" aria-hidden="true" />
      <span className="sr-only">{taglines[0]}</span>
      <span className="tagline-text" aria-hidden="true">
        <AnimatePresence initial={false} mode="wait">
          <motion.span key={position} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.21 }}>
            {taglines[position]}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  )
}

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="shell">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-role"><span className="status-dot" />{profile.role}</div>
            <h1 id="hero-title"><span className="name-word">Dhruv</span><br /><span className="name-word">Aggarwal<span className="accent">.</span></span></h1>
            <Tagline />
            <p className="hero-intro">I design brand identities and motion campaigns, then bring that same visual craft to the web. My work spans generative artwork, online courses, and digital storefronts.</p>
            <div className="hero-actions flex flex-wrap">
              <a className="button primary" href="#work">Explore my work <ArrowRight size={17} /></a>
              <a className="button secondary" href={profile.resume} download><ArrowDownToLine size={17} /> Download résumé</a>
            </div>
            <div className="hero-links flex flex-wrap items-center">
              <ExternalLink href={profile.linkedin} className="icon-button" label="LinkedIn"><Linkedin size={16} /></ExternalLink>
              <ExternalLink href={profile.work} className="icon-button" label="Portfolio archive on Google Drive"><FolderOpen size={16} /></ExternalLink>
              <span className="social-divider" aria-hidden="true" />
              <a href="#contact" className="text-link">Contact me <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <figure data-portrait={Boolean(profile.portrait)} className="hero-art" onPointerMove={event => {
            if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
            const el = event.currentTarget
            const rect = el.getBoundingClientRect()
            el.style.setProperty('--turn-y', ((event.clientX - rect.left) / rect.width * 10 - 5) + 'deg')
            el.style.setProperty('--turn-x', (4 - (event.clientY - rect.top) / rect.height * 8) + 'deg')
          }} onPointerLeave={event => {
            event.currentTarget.style.removeProperty('--turn-x')
            event.currentTarget.style.removeProperty('--turn-y')
          }}>
            <img
              src={profile.portrait ?? publicAsset('media/gold-sculpture.jpg')}
              alt={profile.portrait ? 'Professional portrait of Dhruv Aggarwal' : ''}
              fetchPriority="high"
              width="800"
              height="900"
            />
            <div className="hero-art-overlay" />
            <div className="frame-corner upper-left" aria-hidden="true" />
            <div className="frame-corner upper-right" aria-hidden="true" />
            <figcaption>
              <Compass size={22} strokeWidth={1.5} aria-hidden="true" />
              <span>Gurugram, India</span>
            </figcaption>
          </figure>
        </div>
        <ul className="hero-disciplines grid grid-cols-3">
          {disciplines.map(({ title, label, icon }) => {
            const Icon = strengthIcons[icon]
            return <li key={label}><Icon size={21} strokeWidth={1.55} /><div><strong>{title}</strong><span>{label}</span></div></li>
          })}
        </ul>
        <a className="hero-scroll" href="#work"><ArrowDown size={14} /> Selected work</a>
      </div>
    </section>
  )
}

export function SectionHeading({ id, eyebrow, title, accent, children }: {
  id: string; eyebrow: string; title: string; accent?: string; children?: ReactNode
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow"><span />{eyebrow}</p>
        <h2 id={id}>{title}{accent && <> <span className="accent">{accent}</span></>}</h2>
      </div>
      {children && <div className="section-heading-extra">{children}</div>}
    </div>
  )
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { y: 14 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.44, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <Brand />
        <p>© {new Date().getFullYear()} Dhruv Aggarwal</p>
        <a href="#home" className="text-link">Back to top <ArrowUpRight size={15} /></a>
      </div>
    </footer>
  )
}
