import { AnimatePresence, motion } from 'framer-motion'

type LoadingScreenProps = {
  isVisible: boolean
}

export default function LoadingScreen({ isVisible }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65 } }}
          className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-[#030710]"
        >
          <motion.div
            className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,217,255,0.16),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(244,114,182,0.18),transparent_42%),linear-gradient(145deg,#020617,#0b1124_55%,#160f2f)]"
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="relative z-10 w-[min(96vw,48rem)] space-y-10 text-center">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="text-xs font-semibold uppercase tracking-[0.5em] text-cyan-300/85"
            >
              Loading Portfolio Experience
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
              className="pb-2 text-[clamp(1.05rem,3.2vw,2.2rem)] font-black tracking-[-0.01em] whitespace-nowrap"
            >
              Main character energy initializing{' '}
              <span className="align-middle font-['Segoe_UI_Emoji','Apple_Color_Emoji','Noto_Color_Emoji',sans-serif]">⚡</span>
            </motion.h1>

            <div className="mx-auto h-2 w-full overflow-hidden rounded-full border border-cyan-300/30 bg-white/8 backdrop-blur-xl">
              <motion.div
                className="h-full bg-[linear-gradient(90deg,rgba(34,211,238,0.9),rgba(167,139,250,0.85),rgba(244,114,182,0.9))] shadow-[0_0_25px_rgba(34,211,238,0.65)]"
                initial={{ x: '-100%' }}
                animate={{ x: ['-100%', '5%', '100%'] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
