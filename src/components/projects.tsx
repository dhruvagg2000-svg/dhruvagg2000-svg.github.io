import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Play, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { categories, profile, projects, type Project } from '../profile'
import { ExternalLink, Reveal, SectionHeading } from './layout'

function ProjectVisual({ project }: { project: Project }) {
  if (project.website && project.image) {
    return <div className="site-stage"><div className="site-screen"><span className="screen-chrome" aria-hidden="true"><i /><i /><i /></span><img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" /></div></div>
  }
  return <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
}

function ProjectDialog({ project, close }: { project: Project | null; close: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const exitAnimation = useRef<Animation | null>(null)
  function dismiss() {
    const dialog = dialogRef.current
    if (!dialog || exitAnimation.current) return
    if (document.documentElement.dataset.ambient !== 'moving' || !dialog.animate) {
      close()
      return
    }
    const animation = dialog.animate(
      [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(8px) scale(.99)' }],
      { duration: 150, easing: 'ease-in', fill: 'forwards' },
    )
    exitAnimation.current = animation
    animation.onfinish = close
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!project || !dialog) return
    if (!dialog.open) dialog.showModal()
    document.body.classList.add('dialog-open')
    return () => {
      exitAnimation.current?.cancel()
      exitAnimation.current = null
      if (dialog.open) dialog.close()
      document.body.classList.remove('dialog-open')
    }
  }, [project])

  return (
    <dialog
      className="project-dialog"
      aria-labelledby="project-title"
      ref={dialogRef}
      onCancel={event => { event.preventDefault(); dismiss() }}
      onClick={event => { if (event.target === event.currentTarget) dismiss() }}
    >
      {project && (
        <article className="dialog-content">
          <button className="icon-button dialog-close" aria-label="Close project details" onClick={dismiss}><X size={21} /></button>
          {project.video ? (
            <video className="project-video" src={project.video} poster={project.image} controls playsInline preload="none" aria-label={project.title} />
          ) : (
            <div className={`dialog-image media-${project.id}`}><ProjectVisual project={project} /></div>
          )}
          <div className="dialog-body">
            <p className="eyebrow"><span />{project.client}</p>
            <h2 id="project-title">{project.title}</h2>
            <p className="dialog-summary">{project.summary}</p>
            <ul className="skill-tags">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            <dl className="project-details">
              {project.details.map(detail => (
                <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.text}</dd></div>
              ))}
            </dl>
            {project.gallery?.map(image => <img key={image.src} className="detail-gallery" src={image.src} alt={image.alt} loading="lazy" />)}
            {project.website && <ExternalLink href={project.website} className="button primary">Visit live website <ArrowUpRight size={16} /></ExternalLink>}
            {project.links?.map(link => (
              <ExternalLink key={link.href} href={link.href} className="button secondary">{link.label} <ArrowUpRight size={16} /></ExternalLink>
            ))}
          </div>
        </article>
      )}
    </dialog>
  )
}

export function Projects() {
  const [category, setCategory] = useState<(typeof categories)[number]>('All work')
  const [selected, setSelected] = useState<Project | null>(null)
  const [expanded, setExpanded] = useState(false)
  const filtered = projects.filter(project => category === 'All work' || category === project.category)
  const visible = category === 'All work' && !expanded ? filtered.slice(0, 6) : filtered

  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="shell">
        <SectionHeading id="work-title" eyebrow="Portfolio" title="Selected" accent="work.">
          <p>Brand campaigns, visual storytelling, and digital projects.</p>
        </SectionHeading>
        <div className="work-controls">
          <div className="filters" role="group" aria-label="Filter projects">
            {categories.map(item => (
              <button type="button" key={item} className="filter" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>
          <ExternalLink href={profile.work} className="text-link work-archive">Full portfolio <ArrowUpRight size={16} /></ExternalLink>
        </div>
        <p className="sr-only" role="status">{visible.length} projects shown</p>
        <motion.div className="project-grid" id="project-grid" layout>
          {visible.map(project => (
            <Reveal className="project-reveal" key={project.id}>
              <article className="project-card">
                <div className={`project-media media-${project.id}`}>
                  <ProjectVisual project={project} />
                  <span className="project-category">{project.video && <Play size={11} aria-hidden="true" />}{project.category}</span>
                </div>
                <div className="project-info">
                  <p>{project.client}</p>
                  <h3>
                    <button type="button" onClick={() => setSelected(project)} className="project-open" aria-haspopup="dialog">
                      <span>{project.title}</span><span className="project-arrow"><ArrowUpRight size={19} /></span>
                    </button>
                  </h3>
                  <p className="project-description">{project.summary}</p>
                  {project.website && <ExternalLink href={project.website} className="live-site-link text-link" label={'Visit ' + project.title + ' website'}>Visit website <ArrowUpRight size={15} /></ExternalLink>}
                </div>
              </article>
            </Reveal>
          ))}
        </motion.div>
        {category === 'All work' && (
          <button className="button secondary more-projects" type="button" aria-controls="project-grid" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Show featured projects' : 'View more projects'} <ArrowRight size={17} />
          </button>
        )}
      </div>
      <ProjectDialog project={selected} close={() => setSelected(null)} />
    </section>
  )
}
