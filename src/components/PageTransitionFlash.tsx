import { AnimatePresence, motion } from 'framer-motion'

type PageTransitionFlashProps = {
  transitionKey: number
}

export default function PageTransitionFlash({ transitionKey }: PageTransitionFlashProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={transitionKey}
        initial={{ opacity: 0, clipPath: 'circle(0% at 50% 50%)' }}
        animate={{
          opacity: [0, 0.25, 0],
          clipPath: ['circle(0% at 50% 50%)', 'circle(120% at 50% 50%)', 'circle(120% at 50% 50%)'],
        }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.85, times: [0, 0.5, 1], ease: [0.19, 1, 0.22, 1] }}
        className="pointer-events-none fixed inset-0 z-[70] bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.24),rgba(59,130,246,0.12),transparent_70%)]"
      />
    </AnimatePresence>
  )
}
