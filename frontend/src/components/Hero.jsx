import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react'
import { Link } from 'react-router-dom'

const socials = [
  { label: 'GitHub', href: 'https://github.com/GnanaAnuAbishek', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gnana-anu-abishek-f-402a4721a/', icon: Linkedin },
  { label: 'Email', href: 'mailto:anuabishekgnana@gmail.com', icon: Mail },
]

export default function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-top">
        <div className="hero-copy">
          <p className="eyebrow">Hi, I’m</p>
          <h1 className="hero-name">Gnana Anu Abishek</h1>
          <p className="hero-role">Full Stack Developer<span className="accent-dot">.</span></p>
          <div className="social-row" aria-label="Social links">
            {socials.map(({ label, href, icon: Icon }) => (
              <a className="icon-button" href={href} key={label} aria-label={label} target={label === 'Email' ? undefined : '_blank'} rel="noreferrer">
                <Icon size={20} strokeWidth={1.8} />
              </a>
            ))}
          </div>
        </div>
        <div className="hero-photo-space" role="img" aria-label="Gnana Anu Abishek speaking at a podium">
          <img src="/speaker-at-podium.png" alt="Gnana Anu Abishek at a podium" />
        </div>
      </div>
      <div className="hero-description">
        <p>
          Hello! I’m <span>Gnana Anu Abishek F.</span>, a Full Stack Developer and Software Developer with a strong passion for building innovative, user-friendly, and impactful web applications. I’m dedicated to combining creativity, problem-solving, and technical expertise to transform ideas into practical digital solutions. With experience in frontend development, I focus on creating responsive, efficient, and user-friendly applications using technologies like HTML, CSS, JavaScript, and React.js. I genuinely enjoy understanding requirements, designing intuitive interfaces, and bringing complete applications to life through technology. I’m always eager to learn new technologies, explore innovative ideas, and grow as a software developer.
        </p>
        <Link className="text-link" to="/about">A little about me <ArrowDown size={15} /></Link>
      </div>
      <div className="hero-bottom">
        <p className="hero-availability"><span aria-hidden="true" />Available for work</p>
        <h2>Let’s build something useful.</h2>
        <p>I design and develop responsive, accessible digital experiences.</p>
        <div className="hero-actions">
          <Link className="hero-action hero-action-primary" to="/projects">
            View my work <ArrowDown size={17} />
          </Link>
          <Link className="hero-action" to="/contact">Get in touch</Link>
        </div>
      </div>
    </section>
  )
}
