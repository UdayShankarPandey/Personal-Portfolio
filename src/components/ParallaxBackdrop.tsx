import { motion, useScroll, useTransform } from 'framer-motion'

export default function ParallaxBackdrop() {
  const { scrollY } = useScroll()

  const orbYSlow = useTransform(scrollY, [0, 1800], [0, -120])
  const orbYFast = useTransform(scrollY, [0, 1800], [0, 180])
  const gridY = useTransform(scrollY, [0, 1800], [0, -90])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden">
      <motion.div
        style={{ y: orbYSlow }}
        className="absolute left-[-8rem] top-[12vh] h-[28rem] w-[28rem] rounded-full bg-cyan-400/18 blur-[110px]"
      />
      <motion.div
        style={{ y: orbYFast }}
        className="absolute right-[-7rem] top-[42vh] h-[26rem] w-[26rem] rounded-full bg-fuchsia-500/20 blur-[110px]"
      />
      <motion.div
        style={{ y: gridY }}
        className="absolute inset-0 opacity-[0.16]"
      >
        <div className="h-full w-full bg-[linear-gradient(rgba(148,163,184,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.18)_1px,transparent_1px)] bg-[size:110px_110px]" />
      </motion.div>
    </div>
  )
}
