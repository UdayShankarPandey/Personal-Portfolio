import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FaArrowRight, FaDownload } from 'react-icons/fa'

const introName = 'Uday Shankar Pandey'
const introTitle = 'Software Engineer | Cloud Engineer'
const typedText = 'Cloud Enthusiast | Full Stack Developer | AI Builder'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.45,
    },
  },
}

export default function Hero() {
  const [typedValue, setTypedValue] = useState('')

  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, index) => ({
        id: index,
        size: 2 + (index % 4) * 2,
        left: `${(index * 13) % 100}%`,
        top: `${(index * 17) % 100}%`,
        duration: 8 + (index % 5) * 2,
        delay: index * 0.18,
      })),
    [],
  )

  const textParticles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index,
        size: 1.5 + (index % 3) * 1,
        duration: 2.5 + (index % 4) * 0.5,
        delay: (index % 6) * 0.15,
        offsetX: -10 + Math.random() * 20,
        left: `${28 + Math.random() * 62}%`,
        top: `${12 + Math.random() * 76}%`,
      })),
    [],
  )

  useEffect(() => {
    let timeoutId: number

    if (typedValue.length < typedText.length) {
      timeoutId = window.setTimeout(() => {
        setTypedValue(typedText.slice(0, typedValue.length + 1))
      }, typedValue.length === 0 ? 900 : 45)
    }

    return () => window.clearTimeout(timeoutId)
  }, [typedValue])

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24 text-center"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,rgba(0,217,255,0.16),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(167,139,250,0.2),transparent_28%),linear-gradient(160deg,#050816_0%,#0b1023_42%,#111936_75%,#1a1140_100%)]"
      />

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.04),transparent)] opacity-40" />

      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[-10%] top-[5%] h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.1, 0.95, 1.1],
            opacity: [0.18, 0.3, 0.18],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[-10%] right-[-5%] h-104 w-104 rounded-full bg-fuchsia-500/20 blur-3xl"
        />

        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="absolute rounded-full bg-white/70 shadow-[0_0_18px_rgba(255,255,255,0.7)]"
            style={{
              width: particle.size,
              height: particle.size,
              left: particle.left,
              top: particle.top,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 14, -10, 0],
              opacity: [0.15, 0.8, 0.2],
              scale: [1, 1.8, 1],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(5,8,22,0.12)_45%,rgba(5,8,22,0.75)_100%)]" />

      <div className="section-max-width relative z-10 flex w-full flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.75, ease: 'easeOut' }}
          className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300 shadow-[0_0_35px_rgba(0,217,255,0.15)] backdrop-blur-xl"
        >
          <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
          Available for impactful engineering work
        </motion.div>

        <div className="relative inline-block">
          <motion.h1
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            aria-label={introName}
            className="max-w-full whitespace-nowrap px-2 pb-3 text-[clamp(2.35rem,7vw,6.5rem)] font-black leading-[1.1] tracking-[-0.05em]"
            style={{ perspective: 1200 }}
          >
            {introName.split('').map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                initial={{ opacity: 0, y: 48, rotateX: -90 }}
                animate={{ 
                   opacity: 1, 
                   y: 0,
                   rotateX: 0 
                }}
                transition={{
                   opacity: { duration: 0.7, delay: index * 0.04 + 0.45, ease: [0.16, 1, 0.3, 1] },
                   y: { duration: 0.7, delay: index * 0.04 + 0.45, ease: [0.16, 1, 0.3, 1] },
                   rotateX: { duration: 0.7, delay: index * 0.04 + 0.45, ease: [0.16, 1, 0.3, 1] },
                }}
                className={`inline-block ${letter === ' ' ? 'mr-[0.3em]' : 'text-gradient-full'}`}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </motion.h1>

          <div className="pointer-events-none absolute inset-0">
            {textParticles.map((particle) => (
              <motion.div
                key={particle.id}
                className="absolute rounded-full bg-linear-to-br from-cyan-300 to-fuchsia-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                style={{
                  width: particle.size,
                  height: particle.size,
                  left: particle.left,
                  top: particle.top,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  x: [particle.offsetX, -particle.offsetX, particle.offsetX],
                  y: [-20, 40, -40],
                }}
                transition={{
                  duration: particle.duration,
                  delay: particle.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-3xl text-lg font-medium text-slate-200/90 sm:text-xl md:text-2xl"
        >
          {introTitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.45, duration: 0.8, ease: 'easeOut' }}
          className="mt-8 flex min-h-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-4 shadow-[0_0_30px_rgba(76,201,240,0.08)] backdrop-blur-xl"
        >
          <p className="text-sm font-medium tracking-[0.2em] text-slate-300 uppercase sm:text-base md:text-lg">
            <span className="text-cyan-300">{typedValue}</span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              className="ml-1 inline-block text-fuchsia-300"
            >
              |
            </motion.span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.75, ease: 'easeOut' }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="btn-glow-primary inline-flex items-center justify-center gap-3 px-8 py-4 text-base shadow-[0_0_35px_rgba(34,211,238,0.35)]"
          >
            View Projects
            <FaArrowRight className="text-sm" />
          </motion.a>

          <motion.a
            href="/Uday-Shankar-Pandey-Resume.pdf"
            download
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="btn-glow-secondary inline-flex items-center justify-center gap-3 px-8 py-4 text-base"
          >
            Download Resume
            <FaDownload className="text-sm" />
          </motion.a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-8 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base"
        >
          Building immersive products across modern web, cloud-native systems, and applied AI experiences.
        </motion.p>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.15, duration: 0.7 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-slate-300"
      >
        <span>Scroll</span>
        <span className="flex h-14 w-8 items-start justify-center rounded-full border border-cyan-300/40 bg-white/5 p-1 shadow-[0_0_20px_rgba(34,211,238,0.2)] backdrop-blur-lg">
          <motion.span
            animate={{ y: [0, 20, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.95)]"
          />
        </span>
      </motion.a>
    </section>
  )
}
