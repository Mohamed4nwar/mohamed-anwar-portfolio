
import { motion } from 'framer-motion'
import { ArrowDown,ShieldCheck } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import NetworkGlobe from './NetworkGlobe'

export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="availability"
        >
          <span className="status-dot" />
          FRONT-END ENGINEER & SOC ANALYST
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Mohamed
          <br />
          <span className="gradient-text">Anwar.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="hero-description"
        >
          Building modern digital experiences and protecting
          digital environments through technology,
          creativity and cybersecurity.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <a href="#projects" className="btn btn-primary">
            Explore My Work <ArrowDown size={18} />
          </a>

          <a href="#contact" className="btn btn-outline">
            Contact Me
          </a>
        </motion.div>

        <div className="social-links">
          <a
            href="https://github.com/mohamed4nwar"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={20} />
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={20} />
          </a>

          <span className="social-line" />
          <span>EGYPT</span>
        </div>
      </div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <NetworkGlobe />

        <div className="floating-card card-top">
          <ShieldCheck size={19} />
          <span>Security First</span>
        </div>

        <div className="floating-card card-bottom">
          <span className="status-dot" />
          <span>Creative Development</span>
        </div>
      </motion.div>

      <div className="scroll-indicator">
        SCROLL TO EXPLORE
      </div>
    </section>
  )
}
