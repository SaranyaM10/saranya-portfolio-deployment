import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Icon from '../components/Icon.jsx'
import { about } from '../data/content.js'

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading id="about-title" title="About me" subtitle="M.Sc. IT student, BCA graduate, builder of practical applications." />
        <div className="about-grid">
          <Reveal className="about-text">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          <div className="highlights">
            {about.highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 0.06} className="highlight glass">
                <span className="icon-box"><Icon name={h.icon} /></span>
                <div>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
