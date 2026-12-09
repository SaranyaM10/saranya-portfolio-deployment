import { Mail, Github, Linkedin, MapPin, Briefcase } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { profile } from '../data/content.js'

export default function Contact() {
  const items = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Github, label: 'GitHub', value: 'github.com/SaranyaM10', href: profile.github, external: true },
    { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/saranyam10', href: profile.linkedin, external: true },
    { icon: MapPin, label: 'Location', value: profile.location },
  ]
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container narrow">
        <SectionHeading id="contact-title" title="Let's connect" subtitle={profile.availability} />
        <Reveal className="contact-card glass">
          <p className="availability"><Briefcase size={18} /> Available for internships and entry-level roles</p>
          <ul className="contact-list">
            {items.map(({ icon: I, label, value, href, external }) => (
              <li key={label}>
                <I size={20} aria-hidden="true" />
                <span className="contact-label">{label}</span>
                {href ? (
                  <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{value}</a>
                ) : (
                  <span>{value}</span>
                )}
              </li>
            ))}
          </ul>
          <a className="btn btn-primary" href={`mailto:${profile.email}`}><Mail size={18} /> Send an email</a>
        </Reveal>
      </div>
    </section>
  )
}
