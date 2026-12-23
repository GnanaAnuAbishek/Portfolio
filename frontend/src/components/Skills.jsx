import {
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiPython,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si'

const technologies = [
  ['HTML', SiHtml5], ['CSS', SiCss], ['JavaScript', SiJavascript], ['React.js', SiReact],
  ['Tailwind CSS', SiTailwindcss], ['Python', SiPython], ['Git', SiGit], ['GitHub', SiGithub],
]

export default function Skills() {
  const items = [...technologies, ...technologies]
  return (
    <section className="tech-section" aria-label="Technology stack">
      <div className="tech-track">
        {items.map(([name, Icon], index) => (
          <div className="tech-item" key={`${name}-${index}`}>
            <Icon className="tech-mark" aria-hidden="true" />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
