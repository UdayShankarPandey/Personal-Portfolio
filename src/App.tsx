import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import CursorGlow from './components/CursorGlow'
import Hero from './sections/Hero'
import About from './sections/About'
import Education from './sections/Education'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Certifications from './sections/Certifications'
import Training from './sections/Training'
import Research from './sections/Research'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import PageTransitionFlash from './components/PageTransitionFlash'
import ParallaxBackdrop from './components/ParallaxBackdrop'
import SectionFade from './components/SectionFade'

export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [transitionKey, setTransitionKey] = useState(0)

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => window.clearTimeout(timerId)
  }, [])

  useEffect(() => {
    const handleHashChange = () => {
      setTransitionKey((prev) => prev + 1)
    }

    const handleSectionTransition = () => {
      setTransitionKey((prev) => prev + 1)
    }

    window.addEventListener('hashchange', handleHashChange)
    window.addEventListener('section-transition', handleSectionTransition)

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
      window.removeEventListener('section-transition', handleSectionTransition)
    }
  }, [])

  return (
    <MotionConfig transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }} reducedMotion="user">
      <main className="cinematic-root min-h-screen">
        <ParallaxBackdrop />
        <CursorGlow />
        <LoadingScreen isVisible={isLoading} />

        <AnimatePresence mode="wait">
          {!isLoading && (
            <motion.div
              key="portfolio-content"
              initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <Navbar />
              <PageTransitionFlash transitionKey={transitionKey} />
              <div id="home" className="cinematic-section">
                <Hero />
              </div>

              <div className="cinematic-section">
                <SectionFade>
                  <About />
                </SectionFade>
              </div>
              <div className="cinematic-section">
                <SectionFade delay={0.04}>
                  <Education />
                </SectionFade>
              </div>
              <div className="cinematic-section">
                <SectionFade delay={0.06}>
                  <Skills />
                </SectionFade>
              </div>
              <div className="cinematic-section">
                <SectionFade delay={0.08}>
                  <Projects />
                </SectionFade>
              </div>
              <div className="cinematic-section">
                <SectionFade delay={0.1}>
                  <Certifications />
                </SectionFade>
              </div>
              <div className="cinematic-section">
                <SectionFade delay={0.12}>
                  <Training />
                </SectionFade>
              </div>
              <div className="cinematic-section">
                <SectionFade delay={0.14}>
                  <Research />
                </SectionFade>
              </div>
              <div className="cinematic-section">
                <SectionFade delay={0.16}>
                  <Contact />
                </SectionFade>
              </div>

              <div className="cinematic-section">
                <SectionFade delay={0.18}>
                  <Footer />
                </SectionFade>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  )
}
