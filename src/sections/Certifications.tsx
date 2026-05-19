import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaAws, FaBrain, FaCode, FaRobot } from 'react-icons/fa'
import type { IconType } from 'react-icons'
import ThrowIn from '../components/ThrowIn'

type Cert = {
  title: string
  org: string
  date: string
  icon: IconType
  accent: string
  badge: string
}

const certifications: Cert[] = [
  {
    title: 'AWS Academy Graduate – Cloud Architecting',
    org: 'Amazon Web Services (AWS Academy)',
    date: 'Jan 2026',
    icon: FaAws,
    accent: 'from-orange-400/20 to-yellow-500/10',
    badge: 'Cloud',
  },
  {
    title: 'Generative AI',
    org: 'Infosys Springboard',
    date: 'Sept 2025',
    icon: FaBrain,
    accent: 'from-fuchsia-400/20 to-purple-500/10',
    badge: 'AI',
  },
  {
    title: 'Prompt Engineering',
    org: 'Infosys Springboard',
    date: 'Aug 2025',
    icon: FaRobot,
    accent: 'from-cyan-400/20 to-blue-500/10',
    badge: 'AI',
  },
  {
    title: 'AWS Academy Graduate – Cloud Foundations',
    org: 'Amazon Web Services (AWS Academy)',
    date: 'Apr 2025',
    icon: FaAws,
    accent: 'from-orange-400/20 to-amber-500/10',
    badge: 'Cloud',
  },
  {
    title: 'Responsive Web Design',
    org: 'freeCodeCamp',
    date: 'Nov 2023',
    icon: FaCode,
    accent: 'from-emerald-400/20 to-cyan-500/10',
    badge: 'Web',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
}

export default function Certifications() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="certifications" ref={ref} className="section-padding section-max-width relative overflow-hidden">
      <div className="absolute left-1/2 top-10 -z-10 h-64 w-xl -translate-x-1/2 rounded-full bg-cyan-400/8 blur-3xl" />

      <motion.h2
        initial={{ opacity: 0, y: 22 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="mb-4 text-center text-gradient-full"
      >
        <span className="text-neon-cyan">Certifications</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mx-auto mb-14 max-w-2xl text-center text-base leading-8 text-slate-400"
      >
        Verified credentials in cloud computing, AI, and web development from industry-leading platforms.
      </motion.p>

      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={containerVariants}
        className="grid gap-6 md:grid-cols-2"
      >
        {certifications.map((cert, index) => {
          const Icon = cert.icon
          return (
            <ThrowIn
              key={cert.title}
              delay={0.2 + index * 0.1}
              directionIndex={index}
              directionSeed={`cert-${cert.title}`}
            >
              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(155deg,rgba(7,12,24,0.93),rgba(19,14,42,0.88))] p-6 shadow-[0_12px_50px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-shadow duration-300 hover:shadow-[0_18px_60px_rgba(0,0,0,0.4)]"
              >
                <div className={`absolute inset-0 bg-linear-to-br ${cert.accent} opacity-60`} />
                <div className="absolute -inset-px rounded-3xl border border-cyan-300/0 transition-all duration-300 group-hover:border-cyan-300/30 group-hover:shadow-[0_0_30px_rgba(0,217,255,0.12)]" />

                <div className="relative z-10 flex items-start gap-5">
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-2xl text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.18)] transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(34,211,238,0.32)]">
                    <Icon />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="mb-3 flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                        {cert.badge}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-400">
                        {cert.date}
                      </span>
                    </div>
                    <h3 className="text-base font-bold leading-snug text-white transition-colors duration-300 group-hover:text-cyan-100 sm:text-lg">
                      {cert.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400">{cert.org}</p>
                  </div>
                </div>
              </motion.div>
            </ThrowIn>
          )
        })}
      </motion.div>
    </section>
  )
}
