import { motion } from 'framer-motion'

const skillGroups = [
  {
    title: 'Front-End Development',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React',
      'React Router',
      'Tailwind CSS',
      'Responsive Design',
      'REST APIs',
      'Git & GitHub',
      'Vite',
      'Framer Motion',
    ],
  },
  {
    title: 'Cybersecurity & SOC',
    skills: [
      'Security Operations',
      'SIEM Fundamentals',
      'Log Analysis',
      'Threat Detection',
      'Incident Response',
      'Network Security',
      'Vulnerability Assessment',
      'Security Monitoring',
      'TCP/IP',
      'Linux Fundamentals',
    ],
  },
  {
    title: 'Tools & Technologies',
    skills: [
      'VS Code',
      'Git',
      'GitHub',
      'Node.js',
      'Express',
      'SQLite',
      'Postman',
      'Chrome DevTools',
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-heading">
        <span className="eyebrow">MY EXPERTISE</span>
        <h2>Technical <span className="gradient-text">Skills</span></h2>
        <p>Technologies and areas of knowledge.</p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <motion.div
            className="skill-card"
            key={group.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
          >
            <div className="skill-number">
              0{index + 1}
            </div>

            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}