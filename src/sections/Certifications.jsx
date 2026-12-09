import { BadgeCheck, ExternalLink } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { certifications } from '../data/content.js'

const base = import.meta.env.BASE_URL

export default function Certifications() {
  return (
    <section className="section" id="certifications" aria-labelledby="cert-title">
      <div className="container">
        <SectionHeading id="cert-title" title="Certifications" />
        <div className="cert-grid">
          {certifications.map((c, i) => (
            <Reveal key={c.title} className="cert-card glass" delay={i * 0.08}>
              <span className="icon-box"><BadgeCheck size={22} /></span>
              <h3>{c.title}</h3>
              <p>{c.issuer}</p>
              {c.file && (
                <a className="text-link" href={`${base}${c.file}`} target="_blank" rel="noopener noreferrer">
                  View certificate <ExternalLink size={14} />
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
