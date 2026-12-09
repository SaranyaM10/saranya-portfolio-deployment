import { Github, Linkedin } from 'lucide-react'
import { profile } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-wrap">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React, Vite and Framer Motion</span>
        <span className="footer-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Github size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Linkedin size={18} /></a>
        </span>
      </div>
    </footer>
  )
}
