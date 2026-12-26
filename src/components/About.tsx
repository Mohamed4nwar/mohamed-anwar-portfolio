import { motion } from 'framer-motion'
import { Code2, ShieldCheck, Terminal } from 'lucide-react'

const features = [
  {
    icon: Code2,
    title: 'Front-End Engineering',
    description:
      'Building responsive, interactive and modern web applications using React and JavaScript.',
  },
  {
    icon: ShieldCheck,
    title: 'Cybersecurity',
    description:
      'Security monitoring, threat detection, security analysis and incident response.',
  },
  {
    icon: Terminal,
    title: 'Problem Solving',
    description:
      'Combining technical knowledge and analytical thinking to solve complex challenges.',
  },
]

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="section-heading">
        <span className="eyebrow">GET TO KNOW ME</span>
        <h2>About <span className="gradient-text">Me</span></h2>
        <p>Where development meets cybersecurity.</p>
      </div>

      <div className="about-layout">
        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="code-label">
            &lt;developer profile /&gt;
          </span>

          <h3>
            Technology is more than code.
            <span className="cyan"> It's problem solving.</span>
          </h3>

          <p>
            I'm Mohamed Anwar, a technology professional
            focused on Front-End Engineering and Security
            Operations.
          </p>

          <p>
            I enjoy creating intuitive digital experiences,
            developing responsive applications and
            understanding how to protect systems from
            cybersecurity threats.
          </p>

          <p>
            My goal is to combine development creativity
            with security awareness to build better,
            safer digital products.
          </p>
        </motion.div>

        <div className="feature-list">
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.div
                className="feature-card"
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="feature-icon">
                  <Icon size={25} />
                </div>

                <div>
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}