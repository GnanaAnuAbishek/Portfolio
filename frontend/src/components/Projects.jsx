import { ArrowUpRight, Code2, ExternalLink, Github } from 'lucide-react'
import projects from '../data/projects'

export default function Projects() {
  return (
    <section className="projects section-shell" id="projects">
      <div className="projects-heading">
        <div><p className="eyebrow">Selected work</p><h2>Projects<span className="accent-dot">.</span></h2></div>
        <p>A few things I’ve been building<br />and learning along the way.</p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => {
          const previewName = project.title.split(/[\s-]+/)[0].toLowerCase()
          const previewCopy = project.description.length > 54
            ? `${project.description.slice(0, 51)}...`
            : project.description
          return (
            <article className="project-card" key={project.title}>
              <div className={`project-visual project-visual-${index % 2}`}>
                {project.image ? <img src={project.image} alt={`${project.title} project preview`} /> : (
                  <div className="preview-window">
                    <div className="preview-bar"><span /><span /><span /><i>{previewName}.app</i></div>
                    <div className="preview-content">
                      <div className="preview-logo">{previewName}.</div>
                      <div className="preview-skeleton wide" /><div className="preview-skeleton" />
                      <div className="preview-widget">{previewCopy}</div>
                    </div>
                  </div>
                )}
                <span className="project-index">0{index + 1}</span>
              </div>
              <div className="project-info">
                <div className="project-title-line">
                  <div><h3>{project.title}</h3><span className="project-status"><i />{project.status}</span></div>
                  <div className="project-actions">
                    {project.githubUrl && <a className="icon-button small" href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} source code`}><Github size={17} /></a>}
                    {project.liveUrl && <a className="icon-button small" href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} live site`}><ExternalLink size={17} /></a>}
                  </div>
                </div>
                <p>{project.description}</p>
                <div className="project-tech">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
              </div>
            </article>
          )
        })}
      </div>
      <a className="projects-footnote" href="https://github.com/GnanaAnuAbishek" target="_blank" rel="noreferrer" aria-label="Visit my GitHub profile">
        <Code2 size={16} /> More ideas are always in progress <ArrowUpRight size={14} />
      </a>
    </section>
  )
}
                                                                      