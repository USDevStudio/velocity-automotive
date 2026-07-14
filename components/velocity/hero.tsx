'use client'

import Image from 'next/image'
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'motion/react'
import { useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { Particles, Smoke } from './atmosphere'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const yImg = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const scaleImg = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const opacityText = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  // interactive tilt
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 15 })
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 15 })

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMove}
      className="perspective relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* car image */}
      <motion.div
        style={{ y: yImg, scale: scaleImg, rotateX: rotX, rotateY: rotY }}
        className="absolute inset-0"
      >
        <Image
          src="/velocity-hero.png"
          alt="Yellow Velocity hypercar in a cinematic dark studio"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/20 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
      </motion.div>

      <Smoke />
      <Particles count={30} />

      {/* copy */}
      <motion.div
        style={{ opacity: opacityText }}
        className="relative z-20 mx-auto max-w-5xl px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mb-4 font-sans text-xs tracking-[0.5em] text-primary sm:text-sm"
        >
          THE ART OF SPEED
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-7xl leading-[0.85] tracking-tight text-balance sm:text-8xl md:text-[10rem]"
        >
          BEYOND
          <br />
          <span className="text-gradient-gold">VELOCITY</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mx-auto mt-6 max-w-xl font-sans text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg"
        >
          A limited-series hypercar engineered without compromise. 1,180 horsepower
          of hand-built fury, wrapped in cinematic Italian design.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#featured"
            className="group flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-sans text-sm font-semibold tracking-wide text-primary-foreground transition-transform hover:scale-105 glow-gold"
          >
            Explore the Machine
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border px-8 py-4 font-sans text-sm font-semibold tracking-wide text-foreground backdrop-blur-sm transition-colors hover:border-primary hover:text-primary"
          >
            Book a Test Drive
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 1.4 }, y: { repeat: Infinity, duration: 2 } }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-muted-foreground"
      >
        <ChevronDown className="size-6" />
      </motion.div>
    </section>
  )
}
