import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ShoppingBag,
  Utensils,
  Car,
  Wrench,
} from 'lucide-react'
import { FaGithub} from 'react-icons/fa'

const projects = [
  {
    number: '01',
    name: 'Mat3amy Egypt',
    category: 'Food Delivery Platform',
    description:
      'An Egyptian food delivery platform with restaurant discovery, ordering, delivery tracking and a responsive interface.',
    technologies: [
      'React',
      'Vite',
      'Node.js',
      'Express',
      'Socket.IO',
      'SQLite',
      'Leaflet',
    ],
    icon: Utensils,
    color: 'orange',
    github: 'https://github.com/mohamed4nwar/mat3amy-egypt',
    demo: '',
  },
  {
    number: '02',
    name: 'Masr Market',
    category: 'E-Commerce Platform',
    description:
      'A bilingual Egyptian online shopping experience designed for Arabic and English users.',
    technologies: [
      'Angular',
      'TypeScript',
      'CSS',
      'Responsive UI',
    ],
    icon: ShoppingBag,
    color: 'blue',
    github: 'https://github.com/mohamed4nwar/masr-market',
    demo: '',
  },
  {
    number: '03',
    name: 'Tawfe2ya',
    category: 'Automotive E-Commerce',
    description:
      'An automotive parts and accessories shopping concept for car owners in Egypt.',
    technologies: [
      'React',
      'JavaScript',
      'Material UI',
      'Swiper',
    ],
    icon: Wrench,
    color: 'purple',
    github: 'https://github.com/Mohamed4nwar/tawfe2ya-last',
    demo: '',
  },
  {
    number: '04',
    name: 'Egypt Car Rental',
    category: 'Car Rental Platform',
    description:
      'A responsive car rental website concept designed to help users explore and rent vehicles in Egypt.',
    technologies: [
      'React',
      'JavaScript',
      'React Router',
      'CSS',
    ],
    icon: Car,
    color: 'green',
    github: 'https://github.com/Mohamed4nwar/drive-egypt',
    demo: '',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-heading">
        <span className="eyebrow">SELECTED WORK</span>
        <h2>Featured <span className="gradient-text">Projects</span></h2>
        <p>Some of the digital products I've been developing.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => {
          const Icon = project.icon

          return (
            <motion.article
              className="project-card"
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className={`project-visual ${project.color}`}>
                <span className="project-number">
                  / {project.number}
                </span>

                <Icon size={65} strokeWidth={1.1} />

                <span className="project-orbit" />
              </div>

              <div className="project-info">
                <span className="eyebrow">
                  {project.category}
                </span>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaGithub size={17} />
                      GitHub
                      <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <span className="project-link-placeholder">
                      GitHub link pending
                    </span>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}