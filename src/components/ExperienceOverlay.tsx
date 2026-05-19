import { motion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'

const sectionIds = ['home', 'about', 'education', 'skills', 'projects', 'certifications', 'training', 'research', 'contact']

export default function ExperienceOverlay() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 26, mass: 0.25 })
  const [activeSection, setActiveSection] = useState('home')

  const sectionElements = useMemo(
    () => sectionIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[],
    [],
  )

  useEffect(() => {
    if (sectionElements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]) {
          setActiveSection(visible[0].target.id)
        }
      },
      { threshold: [0.2, 0.35, 0.5, 0.75], rootMargin: '-18% 0px -30% 0px' },
    )

    sectionElements.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [sectionElements])

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="pointer-events-none fixed left-0 top-0 z-[85] h-[3px] w-full origin-left bg-[linear-gradient(90deg,#22d3ee,#818cf8,#f472b6)] shadow-[0_0_18px_rgba(34,211,238,0.65)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="pointer-events-none fixed bottom-6 right-6 z-[65] hidden rounded-2xl border border-white/15 bg-slate-950/45 px-4 py-3 backdrop-blur-xl md:block"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-300/90">Now Viewing</p>
        <p className="mt-1 text-sm font-semibold text-slate-200">
          {activeSection === 'home' ? 'Hero' : activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
        </p>
      </motion.div>
    </>
  )
}
