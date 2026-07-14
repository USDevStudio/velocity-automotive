'use client'

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const start = performance.now()
    const total = 2000
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min((now - start) / total, 1)
      setProgress(Math.round(p * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, 350)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      <motion.div
        initial={{ opacity: 0, letterSpacing: '0.5em' }}
        animate={{ opacity: 1, letterSpacing: '0.25em' }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="font-display text-6xl text-gradient-gold sm:text-8xl"
      >
        VELOCITY
      </motion.div>

      <div className="mt-8 h-px w-56 overflow-hidden bg-border sm:w-72">
        <motion.div
          className="h-full bg-primary"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 font-sans text-xs tracking-[0.4em] text-muted-foreground">
        {progress.toString().padStart(3, '0')} — IGNITION
      </div>
    </motion.div>
  )
}
