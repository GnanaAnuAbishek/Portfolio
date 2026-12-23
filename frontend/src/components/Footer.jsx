import { Github, Linkedin, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer section-shell">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand-mark" to="/">ga<span>.</span></Link>
          <p>Building the web,<br />one thoughtful detail at a time.</p>
          <div className="footer-socials">
            <a href="https://github.com/GnanaAnuAbishek" aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={18} /></a>
            <a href="https://www.linkedin.com/in/gnana-anu-abishek-f-7931b829a/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={18} /></a>
            <a href="mailto:hello@example.com" aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>
        <div className="footer-credits">
          <span>Designed &amp; built with care</span>
          <span>React · JavaScript · HTML · CSS</span>
          <span>© {new Date().getFullYear()} Gnana Anu Abishek</span>
        </div>
      </div>
      <div className="footer-bottom"><span>Full Stack Developer</span><Link to="/">Back to top ↑</Link></div>
    </footer>
  )
}
