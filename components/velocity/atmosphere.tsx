'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'

/* Mouse-follow lighting layer (fixed, page-wide) */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const move = (e: MouseEvent) => {
      el.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, oklch(0.86 0.19 95 / 0.10), transparent 70%)`
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 hidden md:block"
    />
  )
}

/* Floating particles */
type P = { left: number; size: number; delay: number; duration: number; x: number }

export function Particles({ count = 26 }: { count?: number }) {
  const [parts, setParts] = useState<P[]>([])

  useEffect(() => {
    setParts(
      Array.from({ length: count }).map(() => ({
        left: Math.random() * 100,
        size: Math.random() * 3 + 1,
        delay: Math.random() * 8,
        duration: Math.random() * 12 + 10,
        x: (Math.random() - 0.5) * 120,
      })),
    )
  }, [count])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {parts.map((p, i) => (
        <motion.span
          key={i}
          className="absolute bottom-0 rounded-full bg-primary/70"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            boxShadow: '0 0 8px 1px oklch(0.86 0.19 95 / 0.7)',
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: [-10, -420], x: [0, p.x], opacity: [0, 0.9, 0] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

/* Animated drifting smoke */
export function Smoke() {
  const puffs = [
    { left: '10%', drift: '80px', delay: 0, dur: 9 },
    { left: '35%', drift: '-60px', delay: 2.5, dur: 11 },
    { left: '60%', drift: '50px', delay: 1, dur: 10 },
    { left: '82%', drift: '-40px', delay: 4, dur: 12 },
  ]
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 overflow-hidden">
      {puffs.map((p, i) => (
        <span
          key={i}
          className="absolute bottom-0 h-64 w-64 rounded-full blur-3xl"
          style={{
            left: p.left,
            background:
              'radial-gradient(circle, oklch(0.7 0.02 90 / 0.18), transparent 70%)',
            // @ts-expect-error custom prop
            '--drift-x': p.drift,
            animation: `smoke-drift ${p.dur}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}
