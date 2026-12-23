import { ArrowUpRight, Download } from 'lucide-react'

const skills = [
  'HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS', 'Bootstrap',
  'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Flask', 'Python',
  'C#', '.NET', 'Git', 'GitHub', 'Bitbucket',
]
const education = [
  {
    degree: 'Bachelor of Engineering (B.E.) – Computer Science and Engineering',
    years: '2022 – 2026',
    school: 'Adithya Institute of Technology',
    description: 'I completed my Bachelor of Engineering in Computer Science and Engineering at Adithya Institute of Technology. During my academic journey, I developed a strong foundation in software development, programming, data structures, algorithms, and database management. Through academic coursework and hands-on projects, I gained practical experience in web development, frontend and backend technologies, and problem-solving. My final-year project helped me apply my technical knowledge to real-world challenges and strengthened my interest in building innovative software applications.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    years: '2020 – 2022',
    school: 'Brindisi Matriculation Higher Secondary School',
    description: 'I completed my Higher Secondary Certificate (HSC) at Brindisi Matriculation Higher Secondary School. This stage of my education helped me develop a strong academic foundation, analytical thinking, and problem-solving abilities. It also improved my time management, discipline, and ability to adapt to new challenges, preparing me for higher education in Computer Science and Engineering.',
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    years: '2019 – 2020',
    school: 'Brindisi Matriculation Higher Secondary School',
    description: 'I completed my Secondary School Leaving Certificate (SSLC) at Brindisi Matriculation Higher Secondary School during the academic year. This foundational stage strengthened my knowledge across core academic subjects and helped me develop discipline, consistency, and a passion for learning. It provided the foundation for my higher secondary education and future academic growth.',
  },
]

export default function About() {
  const resumeUrl = import.meta.env.VITE_RESUME_URL || '/resume.pdf'
  return (
    <section className="about section-shell" id="about">
      <div className="section-heading">
        <p className="eyebrow">A bit about me</p>
        <h2>Curious by nature.<br /><span>Developer by choice.</span></h2>
      </div>
      <div className="about-grid">
        <div className="about-intro">
          <p>I’m a Full Stack Developer and B.E. Computer Science and Engineering graduate from Adithya Institute of Technology. I enjoy turning thoughtful ideas into useful, dependable web experiences with polished and responsive interfaces.</p>
          <a className="button button-outline" href={resumeUrl} download>
            <Download size={16} /> Download resume
          </a>
        </div>
        <div className="about-details">
          <h3>Technologies I work with</h3>
          <div className="skill-tags">{skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
        </div>
      </div>
      <section className="experience-history" aria-labelledby="experience-title">
        <h3 id="experience-title">Experience</h3>
          <article className="experience-card">
            <div className="experience-top"><h4>Full Stack Developer Intern</h4><ArrowUpRight size={17} /></div>
            <p>Nxtlogic Software Solution</p>
            <span>Built responsive React components and contributed to frontend features.</span>
          </article>
          <article className="experience-card">
            <div className="experience-top"><h4>Full Stack Developer Intern</h4><ArrowUpRight size={17} /></div>
            <p>Nano Nino Inc · Coimbatore, Tamil Nadu</p>
            <ul className="experience-list">
              <li>Developed responsive and reusable UI components using React.js.</li>
              <li>Designed interactive dashboards and implemented frontend functionality.</li>
            </ul>
          </article>
      </section>
      <section className="education-history" aria-labelledby="education-title">
        <h3 id="education-title">Education</h3>
        {education.map(({ degree, years, school, description }) => (
          <article className="education-entry" key={degree}>
            <div className="education-entry-heading">
              <h4>{degree}</h4>
              <span>{years}</span>
            </div>
            <p className="education-school">{school}</p>
            <p className="education-description">{description}</p>
          </article>
        ))}
      </section>
    </section>
  )
}
