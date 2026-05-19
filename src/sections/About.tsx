import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaBolt, FaCloud, FaCodeBranch, FaUserAstronaut } from 'react-icons/fa'
import ThrowIn from '../components/ThrowIn'

const traits = [
  {
    title: 'Problem Solving',
    description: 'Turning ambiguity into clean architecture, reliable systems, and practical outcomes.',
    icon: FaBolt,
  },
  {
    title: 'Adaptability',
    description: 'Moving comfortably across frontend, backend, and cloud workflows as products evolve.',
    icon: FaCodeBranch,
  },
]

const pillars = [
  'Scalable systems mindset',
  'Cloud-first engineering',
  'Full-stack product building',
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="section-padding section-max-width relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(circle_at_center,rgba(0,217,255,0.08),transparent_70%)]" />

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="mb-16 text-center text-gradient-full"
      >
        About <span className="text-neon-cyan">Me</span>
      </motion.h2>

      <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, x: -48 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300 backdrop-blur-xl"
          >
            <FaUserAstronaut />
            Story-driven engineer
          </motion.div>

          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg leading-8 text-slate-200 md:text-xl"
            >
              I&apos;m <span className="font-semibold text-cyan-300">Uday Shankar Pandey</span>, a builder who enjoys the journey from an idea on paper to a system that performs at scale.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="text-base leading-8 text-slate-300 md:text-lg"
            >
              Currently pursuing <span className="font-semibold text-white">B.Tech CSE (Cloud Computing)</span> at <span className="font-semibold text-fuchsia-300">Lovely Professional University</span>, I focus on designing resilient digital experiences backed by thoughtful engineering.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.44 }}
              className="text-base leading-8 text-slate-400 md:text-lg"
            >
              I&apos;m passionate about <span className="text-cyan-300">scalable systems</span>, <span className="text-cyan-300">cloud computing</span>, and <span className="text-cyan-300">full-stack development</span>—the intersection where performance, reliability, and user experience all matter.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="grid gap-4 md:grid-cols-2"
          >
            {traits.map((trait, index) => {
              const Icon = trait.icon

              return (
                <ThrowIn
                  key={trait.title}
                  delay={0.62 + index * 0.1}
                  directionIndex={index}
                  directionSeed={`about-trait-${trait.title}`}
                  className="card-glow-elevated"
                >
                  <motion.div whileHover={{ y: -4, scale: 1.01 }} transition={{ duration: 0.25 }} className="space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-xl text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.16)]">
                      <Icon />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gradient-cyan">{trait.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-400">{trait.description}</p>
                    </div>
                  </motion.div>
                </ThrowIn>
              )
            })}
          </motion.div>
        </motion.div>

        <ThrowIn delay={0.25} directionIndex={5} directionSeed="about-profile-panel" className="flex justify-center lg:justify-end" amount={0.15}>
          <motion.div
            initial={{ opacity: 0, x: 48 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="w-full max-w-md"
          >
            <motion.div
              whileHover={{ rotateX: 8, rotateY: -10, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 180, damping: 14 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative rounded-4xl border border-white/10 bg-[linear-gradient(145deg,rgba(11,16,35,0.9),rgba(24,18,54,0.82))] p-7 shadow-[0_25px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
            >
              <div className="absolute inset-0 rounded-4xl bg-[linear-gradient(135deg,rgba(0,217,255,0.14),transparent_35%,rgba(167,139,250,0.14))] opacity-80" />
              <div className="relative z-10 space-y-6" style={{ transform: 'translateZ(30px)' }}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Profile</p>
                    <h3 className="mt-3 pb-1 text-3xl font-black text-gradient-full">Uday Shankar Pandey</h3>
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.18)]">
                    <FaCloud />
                  </div>
                </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Education</p>
                <p className="mt-3 text-lg font-semibold text-white">B.Tech CSE (Cloud Computing)</p>
                <p className="mt-1 text-sm text-slate-400">Lovely Professional University</p>
              </div>

              <div className="space-y-3">
                {pillars.map((pillar, index) => (
                  <motion.div
                    key={pillar}
                    initial={{ opacity: 0, x: 18 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.55 + index * 0.12 }}
                    className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-3"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-fuchsia-400/10 text-fuchsia-300">
                      <FaCloud className={index === 1 ? '' : 'hidden'} />
                      <FaBolt className={index === 0 ? '' : 'hidden'} />
                      <FaCodeBranch className={index === 2 ? '' : 'hidden'} />
                    </div>
                    <span className="text-sm font-medium text-slate-200">{pillar}</span>
                  </motion.div>
                ))}
              </div>

              <div className="rounded-3xl border border-cyan-300/10 bg-cyan-300/6 p-5">
                <p className="text-sm leading-7 text-slate-300">
                  I aim to engineer solutions that are elegant for users, maintainable for teams, and scalable for the future.
                </p>
              </div>
              </div>
            </motion.div>
          </motion.div>
        </ThrowIn>
      </div>
    </section>
  )
}
