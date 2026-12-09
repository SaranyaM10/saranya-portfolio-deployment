import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, FolderGit2, Github, Linkedin, MapPin } from 'lucide-react'
import { profile } from '../data/content.js'

const base = import.meta.env.BASE_URL

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false)
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="status"><span className="pulse" /> Open to internships</p>
          <h1 id="hero-title">
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </h1>
          <p className="hero-title-role">{profile.title}</p>
          <p className="lead">{profile.intro}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={`${base}Saranya-M-Resume.pdf`} download="Saranya-M-Resume.pdf">
              <Download size={18} /> Download Resume
            </a>
            <a className="btn btn-outline" href="#projects">
              <FolderGit2 size={18} /> Explore Projects
            </a>
          </div>
          <div className="hero-meta">
            <a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={18} /> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} /> LinkedIn</a>
            <span><MapPin size={18} /> {profile.location}</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-photo"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
        >
          <div className="photo-ring">
            {imgFailed ? (
              <div className="photo-fallback" role="img" aria-label="Saranya M.">SM</div>
            ) : (
              <img
                src={`${base}profile.webp`}
                alt="Portrait of Saranya M. in a black blazer and white shirt"
                width="640"
                height="640"
                fetchpriority="high"
                onError={() => setImgFailed(true)}
              />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
