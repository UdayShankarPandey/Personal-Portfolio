import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function CursorGlow() {
  const cursorX = useMotionValue(-120)
  const cursorY = useMotionValue(-120)
  const [isPressed, setIsPressed] = useState(false)

  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 32, mass: 0.25 })
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 32, mass: 0.25 })

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      cursorX.set(event.clientX - 180)
      cursorY.set(event.clientY - 180)
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`)
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`)
    }

    const handlePointerDown = () => setIsPressed(true)
    const handlePointerUp = () => setIsPressed(false)

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('pointerup', handlePointerUp)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerUp)
    }
  }, [cursorX, cursorY])

  return (
    <>
      <motion.div
        aria-hidden
        animate={{ scale: isPressed ? 0.82 : 1, opacity: isPressed ? 0.88 : 1 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed top-0 left-0 z-[60] hidden h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.24),rgba(59,130,246,0.08)_45%,rgba(15,23,42,0)_72%)] blur-2xl md:block"
        style={{ x: smoothX, y: smoothY }}
      />
    </>
  )
}
