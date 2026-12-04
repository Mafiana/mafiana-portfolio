import { useState } from 'react'
import { projects } from '../data/projects'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'webapp', label: 'Web App' },
  { id: 'website', label: 'Website' },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-thumb">
        {project.image ? (
          <img src={project.image} alt={project.name} loading="lazy" />
        ) : (
          <div className="project-thumb-placeholder">{project.name.slice(0, 2)}</div>
        )}
      </div>
      <div className="project-body">
        <div className="project-tag">{project.tag}</div>
        <div className="project-name">{project.name}</div>
        <div className="tech-badges">
          {project.tech.map((t) => (
            <span key={t} className="tech-badge">{t}</span>
          ))}
        </div>
        <p className="project-desc">{project.desc}</p>
        <div className="project-footer">
          {project.live ? (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link">
              View Live <ArrowIcon />
            </a>
          ) : (
            <span className="project-link disabled">Coming soon</span>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const filtered =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects">
      <div className="container">
        <div data-reveal>
          <div className="section-label">My Work</div>
          <h2 className="section-heading">PROJECTS.</h2>
        </div>

        <div className="project-tabs" data-reveal>
          {FILTERS.map((f) => (
            <button
              key={f.id}
              className={`project-tab ${filter === f.id ? 'active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="projects-grid" data-reveal>
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
