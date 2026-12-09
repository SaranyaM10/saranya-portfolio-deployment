import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading.jsx'
import Icon from '../components/Icon.jsx'
import { skillGroups, skillLevelLabels } from '../data/content.js'

const list = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } } }

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          id="skills-title"
          title="Technical skills"
          subtitle="Used in coursework, training and projects. Items marked learning, fundamentals or project exposure are not professional-level experience."
        />
        <div className="skills-grid">
          {skillGroups.map((g) => (
            <motion.article
              key={g.title}
              className="skill-card glass"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <div className="skill-head">
                <span className="icon-box"><Icon name={g.icon} /></span>
                <h3>{g.title}</h3>
              </div>
              <motion.ul
                className="skill-list"
                variants={list}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                {g.skills.map((s) => (
                  <motion.li key={s.name} variants={item}>
                    {s.name}
                    {s.level && <em>{skillLevelLabels[s.level]}</em>}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
