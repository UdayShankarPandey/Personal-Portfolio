import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaBookOpen, FaFileContract, FaSearch } from 'react-icons/fa'
import ThrowIn from '../components/ThrowIn'

const researchWorks = [
  {
    type: 'Patent (Submitted)',
    title: 'Cost-Effective AI-Powered Adaptive Framework for Ultra-Low Latency Cloud Gaming',
    status: ['Submitted', 'Under Review'],
    description: [
      'Proposed an AI-driven framework to reduce latency and optimize cost in cloud gaming systems',
      'Focused on adaptive resource allocation and intelligent workload balancing',
      'Designed for real-time cloud gaming performance improvement',
    ],
    icon: FaFileContract,
    accent: 'from-cyan-400/20 via-blue-500/10 to-fuchsia-500/20',
  },
  {
    type: 'Research Paper (IEEE Format)',
    title: 'Agile DevOps: Bridging Development and Operations for Continuous Delivery',
    status: ['Completed', 'Under Review'],
    description: [
      'Research paper written in IEEE format',
      'Explores integration of Agile and DevOps methodologies',
      'Covers CI/CD pipelines, automation, and scalable system design',
      'Focuses on improving development efficiency and deployment speed',
    ],
    icon: FaBookOpen,
    accent: 'from-fuchsia-400/20 via-purple-500/10 to-cyan-400/20',
  },
]

function getBadgeClass(status: string) {
  if (status === 'Submitted') {
    return 'border-cyan-300/25 bg-cyan-300/10 text-cyan-200'
  }

  if (status === 'Completed') {
    return 'border-fuchsia-300/25 bg-fuchsia-300/10 text-fuchsia-200'
  }

  return 'border-amber-300/25 bg-amber-300/10 text-amber-200'
}

export default function Research() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="research" ref={ref} className="section-padding section-max-width">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-5 text-center text-gradient-full"
      >
        <span className="text-neon-cyan">Research</span> Contributions
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mx-auto mb-12 max-w-3xl text-center text-base leading-8 text-slate-400 md:text-lg"
      >
        Patent and scholarly work focused on scalable systems, adaptive intelligence, and continuous delivery.
      </motion.p>

      <div className="grid gap-8 lg:grid-cols-2">
        {researchWorks.map((work, i) => {
          const Icon = work.icon

          return (
            <ThrowIn key={work.title} delay={0.16 + i * 0.12} directionIndex={i} directionSeed={`research-${work.title}`} amount={0.16}>
              <motion.div
                whileHover={{ y: -8, scale: 1.01 }}
                className="group relative overflow-hidden rounded-4xl border border-white/10 bg-[linear-gradient(160deg,rgba(7,12,24,0.92),rgba(19,16,42,0.88))] p-7 shadow-[0_20px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl"
              >
                <div className={`absolute inset-0 bg-linear-to-br ${work.accent} opacity-55`} />
                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_40%)]" />
                <div className="absolute -inset-px rounded-4xl border border-cyan-300/0 transition-all duration-300 group-hover:border-cyan-300/35 group-hover:shadow-[0_0_40px_rgba(0,217,255,0.16)]" />

                <div className="relative z-10">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-xl text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.2)]">
                        <Icon />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/80">{work.type}</p>
                        <h3 className="mt-3 text-xl font-black leading-snug text-white transition-colors duration-300 group-hover:text-cyan-200">
                          {work.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>

              <div className="mb-5 flex flex-wrap gap-2">
                {work.status.map((item) => (
                  <span
                    key={`${work.title}-${item}`}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${getBadgeClass(item)}`}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="space-y-3 border-t border-white/10 pt-5">
                {work.description.map((point) => (
                  <p key={point} className="flex items-start gap-3 text-sm leading-7 text-slate-300">
                    <FaSearch className="mt-1 shrink-0 text-xs text-cyan-300/80" />
                    <span>{point}</span>
                  </p>
                ))}
              </div>
              </motion.div>
            </ThrowIn>
          )
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-5 text-center text-sm text-slate-300 backdrop-blur-md"
      >
        These works are completed/submitted and currently under review, not yet officially published.
      </motion.div>
    </section>
  )
}
