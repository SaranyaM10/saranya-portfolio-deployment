import { Building2, Users, FolderKanban } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { experience as x } from '../data/content.js'

export default function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="exp-title">
      <div className="container">
        <SectionHeading id="exp-title" title="Experience" subtitle="Internship experience on an ESG platform." />
        <Reveal className="exp-card glass">
          <div className="exp-head">
            <div>
              <h3>{x.role}</h3>
              <p className="exp-org"><Building2 size={16} /> {x.organization}</p>
            </div>
            <div className="exp-badges">
              <span><Users size={14} /> {x.team}</span>
              <span><FolderKanban size={14} /> {x.project}</span>
              {x.dates && <span>{x.dates}</span>}
            </div>
          </div>
          <h4>What I worked on</h4>
          <ul className="bullet-list">
            {x.responsibilities.map((r) => <li key={r}>{r}</li>)}
          </ul>
          <h4>Technologies encountered</h4>
          <ul className="tag-list">
            {x.technologies.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p className="fine-print">{x.note}</p>
        </Reveal>
      </div>
    </section>
  )
}
