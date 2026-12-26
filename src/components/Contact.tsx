import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const subject = encodeURIComponent(
      `Portfolio contact from ${name}`
    )

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )

    window.location.href =
      `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="section-heading">
        <span className="eyebrow">GET IN TOUCH</span>
        <h2>Let's Build Something <span className="gradient-text">Great</span></h2>
        <p>Have a project, opportunity or idea? Let's talk.</p>
      </div>

      <div className="contact-layout">
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3>Let's connect.</h3>

          <p>
            I'm open to discussing front-end development,
            cybersecurity opportunities and interesting
            technology projects.
          </p>

          <a
            href="mailto:YOUR_EMAIL@example.com"
            className="contact-method"
          >
            <Mail />
            <span>
              <small>Email</small>
              mohamed.anwar2607@gmail.com
            </span>
          </a>

          <div className="contact-method">
            <MapPin />
            <span>
              <small>Location</small>
              Egypt
            </span>
          </div>

          <div className="contact-socials">
            <a
              href="https://github.com/mohamed4nwar"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/mohamed4nwar/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={22} />
            </a>
          </div>
        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <label htmlFor="name">Your Name</label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
          />

          <label htmlFor="email">Your Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />

          <label htmlFor="message">Your Message</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me about your project..."
            rows={5}
            required
          />

          <button className="btn btn-primary submit-btn">
            Send Message <Send size={17} />
          </button>

          <small className="form-note">
            Your email application will open to send the message.
          </small>
        </motion.form>
      </div>
    </section>
  )
}