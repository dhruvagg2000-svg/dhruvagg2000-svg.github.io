import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, Play, X } from 'lucide-react'
import { profile, projects, type Project } from '../profile'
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
            <video className={project.category === 'Logo design' ? 'project-video project-video-logo' : 'project-video'} src={project.video} poster={project.image} controls playsInline preload="none" aria-label={project.title} />
          ) : (
            <div className={`dialog-image media-${project.id}${project.category === 'Branding' ? ' dialog-image-creative' : ''}`}><ProjectVisual project={project} /></div>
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
            {project.adminScreenshot && (
              <figure className="admin-screenshot">
                <figcaption>Admin screenshot</figcaption>
                <ExternalLink href={project.adminScreenshot.src} label={`Open full-size admin screenshot for ${project.title}`}>
                  <img src={project.adminScreenshot.src} alt={project.adminScreenshot.alt} width={1902} height={909} loading="lazy" decoding="async" />
                </ExternalLink>
              </figure>
            )}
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

const projectSections = [
  { id: 'websites', title: 'Websites', items: projects.filter(project => project.website) },
  { id: 'creatives', title: 'Creatives', items: projects.filter(project => project.category === 'Branding') },
  { id: 'logos', title: 'Logos', items: projects.filter(project => project.category === 'Logo design') },
  { id: 'motion', title: 'Motion & video', items: projects.filter(project => project.category === 'Motion') },
]

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({})

  function toggleSection(id: string) {
    setExpandedSections(sections => ({ ...sections, [id]: !sections[id] }))
  }

  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="shell">
        <SectionHeading id="work-title" eyebrow="Portfolio" title="Selected" accent="work.">
          <p>Websites, brand campaigns, logos, and motion design.</p>
        </SectionHeading>
        <div className="work-controls">
          <nav className="filters work-jumps" aria-label="Portfolio sections">
            {projectSections.map(({ id, title }) => <a className="filter" href={`#${id}`} key={id}>{title}</a>)}
          </nav>
          <ExternalLink href={profile.work} className="text-link work-archive">Full portfolio <ArrowUpRight size={16} /></ExternalLink>
        </div>
        {projectSections.map(({ id, title, items }) => (
          <section className="project-group" id={id} aria-labelledby={`${id}-title`} key={id}>
            <div className="project-group-heading">
              <h3 id={`${id}-title`}>{title}</h3>
              <button
                className="filter project-more"
                type="button"
                aria-expanded={Boolean(expandedSections[id])}
                aria-controls={`${id}-projects`}
                onClick={() => toggleSection(id)}
              >
                {expandedSections[id] ? 'Show less' : 'Show more'}
                <span className="sr-only"> {title}</span>
                <ChevronDown size={15} aria-hidden="true" />
              </button>
            </div>
            <div className="project-grid" id={`${id}-projects`} data-collapsed={!expandedSections[id] || undefined}>
              {items.map(project => (
                <Reveal className="project-reveal" key={project.id}>
                  <article className="project-card">
                    <div className={`project-media media-${project.id}${project.category === 'Logo design' ? ' project-media-logo' : project.video ? ' project-media-reel' : project.category === 'Branding' ? ' project-media-creative' : ''}`}>
                      <ProjectVisual project={project} />
                      {(project.website || project.video) && (
                        <span className="project-category">
                          {project.video && <Play size={11} aria-hidden="true" />}{project.website ? 'Website' : project.category === 'Logo design' ? 'Logo reveal' : 'Reel'}
                        </span>
                      )}
                    </div>
                    <div className="project-info">
                      <p>{project.client}</p>
                      <h4>
                        <button type="button" onClick={() => setSelected(project)} className="project-open" aria-haspopup="dialog">
                          <span>{project.title}</span><span className="project-arrow"><ArrowUpRight size={19} /></span>
                        </button>
                      </h4>
                      <p className="project-description">{project.summary}</p>
                      {project.website && (
                        <div className="project-site-links">
                          <ExternalLink href={project.website} className="live-site-link text-link" label={`Visit ${project.title} website`}>Visit website <ArrowUpRight size={15} /></ExternalLink>
                          {project.adminScreenshot && (
                            <ExternalLink href={project.adminScreenshot.src} className="live-site-link text-link" label={`Admin screenshot for ${project.title}`}>Admin screenshot <ArrowUpRight size={15} /></ExternalLink>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
      <ProjectDialog project={selected} close={() => setSelected(null)} />
    </section>
  )
}
