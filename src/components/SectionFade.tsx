import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type SectionFadeProps = {
  children: ReactNode
  delay?: number
}

export default function SectionFade({ children, delay = 0 }: SectionFadeProps) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <>{children}</>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 44, scale: 0.985, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.95, delay, ease: [0.16, 1, 0.3, 1] }}
      className="will-change-transform relative"
    >
      <motion.div
        aria-hidden
        initial={{ opacity: 0, x: -70 }}
        whileInView={{ opacity: [0, 0.85, 0], x: [-70, 20, 120] }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.1, delay: delay + 0.06, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute left-[10%] right-[10%] top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(56,189,248,0.7),rgba(244,114,182,0.7),transparent)]"
      />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: delay + 0.04 }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
