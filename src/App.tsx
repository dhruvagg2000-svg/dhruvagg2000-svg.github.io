import { useEffect, useState } from 'react'
import { Atmosphere } from './scene/Atmosphere'
import { MotionConfig } from 'framer-motion'
import { Contact } from './components/contact'
import { Footer, Header, Hero } from './components/layout'
import { About, Education, Experience, Skills } from './components/profile-sections'
import { Projects } from './components/projects'

export default function App() {
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    try { setPaused(localStorage.getItem('ambient-motion') === 'paused') } catch { /* Storage is optional. */ }
  }, [])
  function toggleMotion() {
    setPaused(!paused)
    try { localStorage.setItem('ambient-motion', paused ? 'moving' : 'paused') } catch { /* Session preference still applies. */ }
  }
  return (
    <MotionConfig reducedMotion="user">
      <Atmosphere paused={paused} />
      <Header paused={paused} toggleMotion={toggleMotion} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
