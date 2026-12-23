import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Braces, Database, PanelsTopLeft, Server } from 'lucide-react'
import { Link } from 'react-router-dom'

const services = [
  { title: 'Frontend Development', icon: PanelsTopLeft, description: 'Build responsive and interactive user interfaces using HTML, CSS, JavaScript, React.js, and Tailwind CSS.' },
  { title: 'Backend Development', icon: Server, description: 'Develop robust server-side applications and REST APIs using Node.js and Express.js.' },
  { title: 'Full Stack Development', icon: Server, description: 'Develop complete web applications by integrating frontend, backend, APIs, and databases using the MERN stack.' },
  { title: 'REST API Development & Integration', icon: Braces, description: 'Build and integrate RESTful APIs using Node.js and Express.js to connect frontend applications with backend services.' },
  { title: 'Database Management', icon: Database, description: 'Design, manage, and integrate databases using MongoDB and SQL.' },
  { title: 'UI/UX Development', icon: Braces, description: 'Create intuitive user experiences with responsive layouts and modern interfaces.' },
]

export default function Services() {
  const [open, setOpen] = useState(0)
  return (
    <>
      <section className="services section-shell" id="services">
        <div className="services-list">
          <p className="eyebrow">How I can help</p>
          <h2>What I do<span className="accent-dot">?</span></h2>
          <div className="accordion">
            {services.map(({ title, icon: Icon, description }, index) => {
              const expanded = open === index
              return (
                <article className={`service-card${expanded ? ' expanded' : ''}`} key={title}>
                  <button className="service-toggle" type="button" aria-expanded={expanded} onClick={() => setOpen(expanded ? -1 : index)}>
                    <span className="service-title"><Icon size={19} />{title}</span>
                    <ArrowDown className={expanded ? 'chevron rotated' : 'chevron'} size={18} />
                  </button>
                  {expanded && <p className="service-description">{description}</p>}
                </article>
              )
            })}
          </div>
        </div>
        <div className="code-art" aria-hidden="true">
          <span className="code-line"><i>01</i> const <b>build</b> = (idea) =&gt; {'{'}</span>
          <span className="code-line"><i>02</i> &nbsp; return <em>beautiful</em>(idea);</span>
          <span className="code-line"><i>03</i> {'}'}</span>
          <span className="code-line"><i>04</i> </span>
          <span className="code-line"><i>05</i> build(<b>your next idea</b>);</span>
          <span className="code-line"><i>06</i> <em>// from concept to code</em></span>
        </div>
      </section>
      <section className="services-cta section-shell" aria-labelledby="services-cta-title">
        <div>
          <p className="eyebrow">Let’s build something</p>
          <h2 id="services-cta-title">Have a Project in Mind<span className="accent-dot">?</span></h2>
          <p>Have an idea or project you'd like to bring to life? I'm always excited to explore new opportunities, collaborate with creative people, and build meaningful digital experiences.</p>
          <p className="services-cta-note">Let’s connect and create something amazing together!</p>
        </div>
        <Link className="button button-outline services-cta-link" to="/contact">
          Let’s connect <ArrowUpRight size={16} />
        </Link>
      </section>
    </>
  )
}
