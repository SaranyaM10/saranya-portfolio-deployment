import { GraduationCap } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { education } from '../data/content.js'

export default function Education() {
  return (
    <section className="section" id="education" aria-labelledby="edu-title">
      <div className="container narrow">
        <SectionHeading id="edu-title" title="Education" />
        <ol className="timeline">
          {education.map((e, i) => (
            <Reveal as="li" key={e.degree} className="timeline-item" delay={i * 0.1}>
              <span className="timeline-dot"><GraduationCap size={16} /></span>
              <div className="glass timeline-card">
                <p className="timeline-date">{e.dates}</p>
                <h3>{e.degree}</h3>
                <p className="timeline-inst">{e.institution}</p>
                <p className="timeline-result">{e.result}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
