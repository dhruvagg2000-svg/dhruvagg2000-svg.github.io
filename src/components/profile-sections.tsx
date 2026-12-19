import { useState } from 'react'
import { ArrowDownToLine, ArrowUpRight, Award, BriefcaseBusiness, Code2, Film, GraduationCap, MapPin, PenTool, Plus, Sparkles, Target, UsersRound } from 'lucide-react'
import { certifications, education, profile, roles, skills } from '../profile'
import { Reveal, SectionHeading } from './layout'

export function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="shell about-grid">
        <div>
          <SectionHeading id="about-title" eyebrow="About me" title="Design with" accent="purpose." />
          <a className="text-link" href={profile.resume} download><ArrowDownToLine size={17} /> Download my résumé <ArrowUpRight size={15} /></a>
        </div>
        <Reveal className="about-copy">
          <p className="about-lead">I’m Dhruv Aggarwal, a Senior Graphic & Visual Designer and Full Stack Developer. I work on both sides of a digital experience, from how it looks to how it works.</p>
          <p>I started in creative leadership at SpectraGenie, then broadened my practice through social design and digital growth roles with businesses in India and Dubai. At India Shelter Finance, I design campaigns, produce motion content, and bring AI-assisted workflows into day-to-day creative production.</p>
          <p>As an AI Web Designer and AI UI/UX Designer, I shape layouts around what a visitor needs to do next. As an AI Creative Technologist and Generative AI Designer, I explore visual directions for brands and develop them into campaign artwork.</p>
          <div className="about-note"><Code2 size={22} strokeWidth={1.6} /><span><strong>Engineering background</strong><span>My degree in electronics and communication engineering informs how I approach software and solve problems.</span></span></div>
        </Reveal>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section className="section experience-section" id="experience" aria-labelledby="experience-title">
      <div className="shell">
        <SectionHeading id="experience-title" eyebrow="Experience" title="Career" accent="journey.">
          <p>From leading a design team to delivering campaigns and managing digital growth.</p>
        </SectionHeading>
        <Reveal className="timeline">
          {roles.map((role, index) => (
            <details className="timeline-item" key={role.company} open={index === 0 ? true : undefined}>
              <summary>
                {role.logo ? (
                  <span className="timeline-logo"><img src={role.logo} alt="" loading="lazy" decoding="async" /></span>
                ) : (
                  <span className="timeline-icon" aria-hidden="true"><BriefcaseBusiness size={19} strokeWidth={1.65} /></span>
                )}
                <span className="timeline-title"><strong>{role.title}</strong><span>{role.company}</span></span>
                <span className="timeline-meta">
                  {role.period && <span>{role.period}</span>}
                  <span><MapPin size={13} />{role.location}</span>
                </span>
                <span className="timeline-toggle"><Plus size={19} /></span>
              </summary>
              <ul className="timeline-details">{role.highlights.map(item => <li key={item}>{item}</li>)}</ul>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

const skillIcons = { pen: PenTool, film: Film, code: Code2, sparkles: Sparkles, target: Target, users: UsersRound }
const skillFilters = ['All skills', 'Technical', 'Professional', 'Interpersonal'] as const

export function Skills() {
  const [filter, setFilter] = useState<(typeof skillFilters)[number]>('All skills')
  const visible = skills.filter(skill => filter === 'All skills' || skill.kind === filter)

  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="shell">
        <SectionHeading id="skills-title" eyebrow="Capabilities" title="Skills &amp;" accent="expertise." />
        <div className="filters" role="group" aria-label="Filter skills">
          {skillFilters.map(item => <button key={item} className="filter" type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
        <p className="sr-only" role="status">{visible.length} skill groups shown</p>
        <div className="skills-grid">
          {visible.map(({ title, icon, description, tools }) => {
            const Icon = skillIcons[icon]
            return (
              <Reveal key={title}>
                <article className="skill-card">
                  <span className="skill-icon"><Icon size={24} strokeWidth={1.6} /></span>
                  <h3>{title}</h3><p>{description}</p>
                  <ul className="skill-tags">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section className="section education-section" id="education" aria-labelledby="education-title">
      <div className="shell">
        <SectionHeading id="education-title" eyebrow="Credentials" title="Education &amp;" accent="training." />
        <div className="credentials-grid">
          <Reveal className="credential-card">
            <h3><GraduationCap size={22} strokeWidth={1.65} /> Education</h3>
            <ul>
              {education.map(item => <li key={item.title}><strong>{item.title}</strong><p>{item.place}</p><small>{item.period}</small></li>)}
            </ul>
          </Reveal>
          <Reveal className="credential-card">
            <h3><Award size={22} strokeWidth={1.65} /> Certifications &amp; training</h3>
            <ul>
              {certifications.map(item => <li key={item.title}><strong>{item.title}</strong><p>{item.place}</p></li>)}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
