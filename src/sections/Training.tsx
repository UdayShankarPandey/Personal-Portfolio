import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaCode, FaLightbulb, FaLayerGroup, FaSort, FaBrain } from 'react-icons/fa'

const outcomes = [
  { label: 'Algorithmic thinking and problem solving', icon: FaBrain },
  { label: 'Hands-on coding exercises', icon: FaCode },
  { label: 'Implemented a web-based task manager', icon: FaLayerGroup },
  { label: 'Practiced recursion, sorting, searching', icon: FaSort },
  { label: 'Mastered stacks and queues', icon: FaLightbulb },
]

const techStack = ['HTML', 'CSS', 'JavaScript', 'C++']

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  },
}

export default function Training() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="training" ref={ref} className="section-padding section-max-width relative overflow-hidden">
      <div className="absolute left-1/2 top-16 -z-10 h-72 w-96 -translate-x-1/2 rounded-full bg-fuchsia-500/10 blur-3xl" />

      <motion.h2
        initial={{ opacity: 0, y: 22 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="mb-4 text-center text-gradient-full"
      >
        Practical <span className="text-neon-cyan">Training</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mx-auto mb-16 max-w-2xl text-center text-base leading-8 text-slate-400"
      >
        Structured learning experiences focused on practical implementation, algorithm design, and production-ready coding habits.
      </motion.p>

      <div className="mx-auto max-w-4xl">
        {/* Timeline spine */}
        <div className="relative">
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ originY: 0 }}
            className="absolute left-6 top-0 h-full w-0.5 bg-linear-to-b from-cyan-400/80 via-fuchsia-400/60 to-transparent"
          />

          {/* Timeline entry */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative pl-16"
          >
            {/* Dot */}
            <div className="absolute left-3.5 top-5 h-5 w-5 rounded-full border-2 border-cyan-300 bg-slate-950 shadow-[0_0_18px_rgba(34,211,238,0.7)]" />

            {/* Card */}
            <motion.div
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ duration: 0.25 }}
              className="group relative overflow-hidden rounded-4xl border border-white/10 bg-[linear-gradient(155deg,rgba(9,14,28,0.92),rgba(22,14,46,0.88))] shadow-[0_20px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            >
              <div className="absolute -inset-px rounded-4xl border border-cyan-300/0 transition-all duration-300 group-hover:border-cyan-300/30 group-hover:shadow-[0_0_38px_rgba(0,217,255,0.14)]" />

              {/* Header banner */}
              <div className="relative overflow-hidden bg-[linear-gradient(120deg,rgba(0,217,255,0.14),rgba(167,139,250,0.14))] px-8 py-7">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,217,255,0.18),transparent_55%)]" />
                <div className="relative z-10 flex flex-wrap items-start justify-between gap-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.38em] text-cyan-300">Training Program</p>
                    <h3 className="mt-3 text-2xl font-black text-white sm:text-3xl">
                      Data Structures and Algorithms
                    </h3>
                    <p className="mt-3 text-base font-medium text-fuchsia-300">
                      Centre for Professional Enhancement, LPU
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center shadow-[0_0_24px_rgba(34,211,238,0.1)] backdrop-blur-xl">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Completed</p>
                    <p className="mt-1 text-lg font-bold text-cyan-300">July 2025</p>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="grid gap-8 p-8 md:grid-cols-[1fr_auto]">
                {/* Outcomes */}
                <div>
                  <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
                    Key Learning Outcomes
                  </p>
                  <motion.ul
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    variants={containerVariants}
                    className="space-y-4"
                  >
                    {outcomes.map((outcome) => {
                      const Icon = outcome.icon
                      return (
                        <motion.li
                          key={outcome.label}
                          variants={itemVariants}
                          className="group flex items-start gap-4 rounded-2xl border border-white/8 bg-white/5 px-5 py-4 transition-all duration-300 hover:border-cyan-300/35 hover:bg-white/8 hover:shadow-[0_0_18px_rgba(0,217,255,0.1)]"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-sm text-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.18)] transition-all duration-300 group-hover:shadow-[0_0_22px_rgba(34,211,238,0.35)]">
                            <Icon />
                          </div>
                          <span className="pt-1 text-sm leading-6 text-slate-200 sm:text-base">
                            {outcome.label}
                          </span>
                        </motion.li>
                      )
                    })}
                  </motion.ul>
                </div>

                {/* Tech stack column */}
                <div className="flex flex-col gap-6 md:items-end">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                    <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
                      Tech Used
                    </p>
                    <div className="flex flex-wrap gap-3 md:flex-col">
                      {techStack.map((tech, index) => (
                        <motion.div
                          key={tech}
                          initial={{ opacity: 0, scale: 0.88 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ delay: 0.5 + index * 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] as const }}
                          className="rounded-2xl border border-cyan-300/18 bg-cyan-300/8 px-4 py-2.5 text-center text-sm font-semibold text-cyan-200"
                        >
                          {tech}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.75, duration: 0.55 }}
                    className="rounded-2xl border border-fuchsia-300/20 bg-fuchsia-300/5 px-5 py-3 text-sm font-medium text-fuchsia-200 shadow-[0_0_20px_rgba(232,121,249,0.08)]"
                  >
                    Program Completed ✓
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
