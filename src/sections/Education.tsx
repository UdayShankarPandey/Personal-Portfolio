import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaGraduationCap, FaMapMarkerAlt, FaCalendarAlt, FaStar } from 'react-icons/fa'
import ThrowIn from '../components/ThrowIn'

type EducationEntry = {
  degree: string
  school: string
  score: string
  scoreLabel: string
  duration: string
  location: string
  current?: boolean
  accent: string
}

const education: EducationEntry[] = [
  {
    degree: 'B.Tech CSE (Cloud Computing)',
    school: 'Lovely Professional University',
    score: '7.19',
    scoreLabel: 'CGPA',
    duration: 'Aug 2023 – Present',
    location: 'Punjab, India',
    current: true,
    accent: 'from-cyan-400/22 to-blue-500/12',
  },
  {
    degree: 'Intermediate (Science)',
    school: 'St. Karens Secondary School',
    score: '77%',
    scoreLabel: 'Percentage',
    duration: 'Apr 2022 – Mar 2023',
    location: 'Patna, Bihar',
    accent: 'from-fuchsia-400/20 to-purple-500/10',
  },
  {
    degree: 'Matriculation',
    school: 'St. Karens Secondary School',
    score: '87%',
    scoreLabel: 'Percentage',
    duration: 'Apr 2020 – Mar 2021',
    location: 'Patna, Bihar',
    accent: 'from-emerald-400/20 to-cyan-500/10',
  },
]

export default function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" ref={ref} className="section-padding section-max-width relative overflow-hidden">
      <div className="absolute left-1/2 top-16 -z-10 h-72 w-96 -translate-x-1/2 rounded-full bg-cyan-400/8 blur-3xl" />

      <motion.h2
        initial={{ opacity: 0, y: 22 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="mb-4 text-center text-gradient-full"
      >
        My <span className="text-neon-cyan">Education</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mx-auto mb-16 max-w-2xl text-center text-base leading-8 text-slate-400"
      >
        Academic foundations that shaped my engineering perspective and technical depth.
      </motion.p>

      {/* Timeline */}
      <div className="mx-auto max-w-3xl">
        <div className="relative">
          {/* Spine */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as const }}
            style={{ originY: 0 }}
            className="absolute left-6 top-4 h-[calc(100%-2rem)] w-0.5 bg-linear-to-b from-cyan-400/80 via-fuchsia-400/50 to-emerald-400/40"
          />

          <div className="space-y-10">
            {education.map((entry, index) => (
              <ThrowIn
                key={entry.degree}
                delay={0.14 + index * 0.12}
                directionIndex={index}
                directionSeed={`education-${entry.degree}`}
                className="relative pl-16"
              >
                {/* Timeline dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.25 + index * 0.18, duration: 0.4, type: 'spring', stiffness: 200 }}
                  className={`absolute left-2.5 top-6 h-7 w-7 rounded-full border-2 bg-slate-950 flex items-center justify-center text-xs ${entry.current ? 'border-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.75)]' : 'border-fuchsia-400/70 shadow-[0_0_12px_rgba(232,121,249,0.4)]'}`}
                >
                  <FaGraduationCap className={entry.current ? 'text-cyan-300' : 'text-fuchsia-300'} />
                </motion.div>

                {/* Card */}
                <motion.div
                  whileHover={{ y: -5, scale: 1.01 }}
                  transition={{ duration: 0.25 }}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(155deg,rgba(7,12,24,0.93),rgba(19,14,42,0.88))] p-6 shadow-[0_12px_50px_rgba(0,0,0,0.3)] backdrop-blur-xl hover:shadow-[0_18px_60px_rgba(0,0,0,0.4)]"
                >
                  <div className={`absolute inset-0 bg-linear-to-br ${entry.accent} opacity-65`} />
                  <div className="absolute -inset-px rounded-3xl border border-cyan-300/0 transition-all duration-300 group-hover:border-cyan-300/28 group-hover:shadow-[0_0_28px_rgba(0,217,255,0.1)]" />

                  <div className="relative z-10">
                    {/* Top row */}
                    <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                      <div>
                        {entry.current && (
                          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                            Current
                          </span>
                        )}
                        <h3 className="text-xl font-black leading-tight text-white group-hover:text-cyan-100 transition-colors duration-300 sm:text-2xl">
                          {entry.degree}
                        </h3>
                        <p className="mt-2 text-base font-semibold text-fuchsia-300">{entry.school}</p>
                      </div>

                      {/* Score badge */}
                      <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-center backdrop-blur-xl shadow-[0_0_20px_rgba(34,211,238,0.1)]">
                        <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">{entry.scoreLabel}</p>
                        <p className="mt-1 flex items-center gap-1.5 text-2xl font-black text-cyan-300">
                          <FaStar className="text-sm text-yellow-400" />
                          {entry.score}
                        </p>
                      </div>
                    </div>

                    {/* Meta row */}
                    <div className="flex flex-wrap gap-5 border-t border-white/8 pt-4">
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <FaCalendarAlt className="text-cyan-400/70" />
                        {entry.duration}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <FaMapMarkerAlt className="text-fuchsia-400/70" />
                        {entry.location}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </ThrowIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
