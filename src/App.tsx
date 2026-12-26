import { useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const { scrollYProgress } = useScroll()

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    document.title =
      'Mohamed Anwar | Front-End Engineer & SOC Analyst'
  }, [])

  return (
    <>
      <motion.div
        className="scroll-progress"
        style={{ scaleX }}
      />

      <div className="site-background">
        <div className="background-glow glow-one" />
        <div className="background-glow glow-two" />
      </div>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  )
}