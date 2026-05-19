import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

type ThrowInProps = {
  children: ReactNode
  delay?: number
  className?: string
  amount?: number
  directionIndex?: number
  directionSeed?: string
}

type ThrowOrigin = {
  x: number
  y: number
  rotate: number
}

function getThrowOrigin(element: HTMLElement): ThrowOrigin {
  const rect = element.getBoundingClientRect()
  const viewportX = window.innerWidth / 2
  const viewportY = window.innerHeight / 2

  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2

  const dx = (centerX - viewportX) / Math.max(viewportX, 1)
  const dy = (centerY - viewportY) / Math.max(viewportY, 1)

  const xDirection = dx >= 0 ? 1 : -1
  const yDirection = dy >= 0 ? 1 : -1

  return {
    x: xDirection * (120 + Math.abs(dx) * 140),
    y: yDirection * (60 + Math.abs(dy) * 120),
    rotate: xDirection * (8 + Math.abs(dy) * 7),
  }
}

function getIndexedThrowOrigin(index: number): ThrowOrigin {
  const vectors: ThrowOrigin[] = [
    { x: -220, y: -140, rotate: -18 },
    { x: 240, y: -130, rotate: 17 },
    { x: -260, y: 20, rotate: -15 },
    { x: 260, y: 10, rotate: 15 },
    { x: -210, y: 180, rotate: -16 },
    { x: 220, y: 170, rotate: 16 },
    { x: 0, y: -220, rotate: 10 },
    { x: 0, y: 220, rotate: -10 },
  ]

  return vectors[Math.abs(index) % vectors.length]
}

function hashSeed(seed: string): number {
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0
  }
  return Math.abs(hash)
}

function getSeededThrowOrigin(seed: string): ThrowOrigin {
  const vectors: ThrowOrigin[] = [
    { x: -300, y: -210, rotate: -24 },
    { x: 315, y: -230, rotate: 25 },
    { x: -340, y: -45, rotate: -21 },
    { x: 355, y: -25, rotate: 22 },
    { x: -330, y: 125, rotate: -20 },
    { x: 335, y: 135, rotate: 20 },
    { x: -260, y: 260, rotate: -18 },
    { x: 280, y: 280, rotate: 18 },
    { x: 0, y: -325, rotate: 14 },
    { x: 0, y: 340, rotate: -14 },
    { x: -390, y: 15, rotate: -26 },
    { x: 400, y: 10, rotate: 26 },
  ]

  const hashed = hashSeed(seed)
  const base = vectors[hashed % vectors.length]
  const xJitter = (hashed % 55) - 27
  const yJitter = ((Math.floor(hashed / 7) % 60) - 30)
  const rJitter = ((Math.floor(hashed / 13) % 8) - 4)

  return {
    x: base.x + xJitter,
    y: base.y + yJitter,
    rotate: base.rotate + rJitter,
  }
}

export default function ThrowIn({ children, delay = 0, className, amount = 0.2, directionIndex, directionSeed }: ThrowInProps) {
  const shouldReduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement | null>(null)
  const [origin, setOrigin] = useState<ThrowOrigin>({ x: 120, y: 90, rotate: 8 })

  useEffect(() => {
    if (!ref.current || shouldReduceMotion) return

    const syncOrigin = () => {
      if (!ref.current) return

      if (typeof directionIndex === 'number') {
        setOrigin(getIndexedThrowOrigin(directionIndex))
        return
      }

      if (directionSeed) {
        setOrigin(getSeededThrowOrigin(directionSeed))
        return
      }

      setOrigin(getThrowOrigin(ref.current))
    }

    syncOrigin()
    window.addEventListener('resize', syncOrigin)
    return () => window.removeEventListener('resize', syncOrigin)
  }, [shouldReduceMotion, directionIndex, directionSeed])

  if (shouldReduceMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: origin.x, y: origin.y, rotate: origin.rotate, scale: 0.9, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount }}
      transition={{
        opacity: { duration: 0.45, delay: delay * 0.8 },
        filter: { duration: 0.6, delay: delay * 0.85 },
        x: { type: 'spring', stiffness: 130, damping: 18, mass: 0.82, delay },
        y: { type: 'spring', stiffness: 130, damping: 18, mass: 0.82, delay },
        rotate: { type: 'spring', stiffness: 120, damping: 16, delay },
        scale: { type: 'spring', stiffness: 130, damping: 16, delay },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
