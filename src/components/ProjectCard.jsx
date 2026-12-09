import { Github, ExternalLink, Check, Lock } from 'lucide-react'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import { profile } from '../data/content.js'

export default function ProjectCard({ project, index }) {
  const { title, type, overview, tech, features, repo, demo, icon, gradient } = project
  return (
    <Reveal as="article" className="project-card glass" delay={(index % 2) * 0.08}>
      <div className={`project-art ${gradient}`} aria-hidden="true">
        <div className="art-grid" />
        <div className="art-window">
          <span /><span /><span />
          <div className="art-bars"><i /><i /><i /><i /></div>
        </div>
        <div className="art-icon"><Icon name={icon} size={34} /></div>
      </div>
      <div className="project-body">
        <p className={`project-type ${project.private ? 'is-internship' : ''}`}>{type}</p>
        <h3>{title}</h3>
        <p className="project-overview">{overview}</p>
        <ul className="tag-list" aria-label="Technologies">
          {tech.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <h4>Key features</h4>
        <ul className="feature-list">
          {features.map((f) => (
            <li key={f}><Check size={15} aria-hidden="true" />{f}</li>
          ))}
        </ul>
        <div className="project-links">
          {repo ? (
            <a className="btn btn-small btn-outline" href={repo} target="_blank" rel="noopener noreferrer">
              <Github size={16} /> Source code
            </a>
          ) : project.private ? (
            <span className="link-note"><Lock size={14} /> Internship work — no public repository</span>
          ) : (
            <a className="btn btn-small btn-outline" href={profile.github} target="_blank" rel="noopener noreferrer">
              <Github size={16} /> GitHub profile
            </a>
          )}
          {demo ? (
            <a className="btn btn-small btn-primary" href={demo} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={16} /> Live demo
            </a>
          ) : (
            <span className="link-note">No live demo available</span>
          )}
        </div>
      </div>
    </Reveal>
  )
}
