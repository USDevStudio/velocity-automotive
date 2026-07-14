'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Reveal } from './reveal'

const HIGHLIGHTS = [
  { k: 'Powertrain', v: 'Twin-Turbo V8 Hybrid' },
  { k: 'Chassis', v: 'Monocoque Carbon Fiber' },
  { k: 'Production', v: 'Limited to 99 Units' },
  { k: 'Handcraft', v: '400 Hours per Car' },
]

export function Featured() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section id="featured" className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="font-sans text-xs tracking-[0.4em] text-primary">FEATURED SUPERCAR</p>
          <h2 className="mt-4 max-w-2xl font-display text-5xl leading-[0.9] tracking-tight text-balance sm:text-7xl">
            THE <span className="text-gradient-gold">AURORA GT</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          <div ref={ref} className="perspective">
            <motion.div
              style={{ y }}
              initial={{ opacity: 0, scale: 0.92, rotateY: -12 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-border"
            >
              <Image
                src="/velocity-featured.png"
                alt="Side profile of the Velocity Aurora GT hypercar"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </motion.div>
          </div>

          <div>
            <Reveal delay={0.1}>
              <p className="font-sans text-lg leading-relaxed text-muted-foreground text-pretty">
                Sculpted in the wind and forged in fire, the Aurora GT is our most
                uncompromising creation. Every surface channels air, every gram is
                accounted for, and every drive is an event you will never forget.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border">
              {HIGHLIGHTS.map((h, i) => (
                <Reveal key={h.k} delay={0.05 * i}>
                  <div className="h-full bg-card p-6 transition-colors hover:bg-secondary">
                    <div className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                      {h.k}
                    </div>
                    <div className="mt-2 font-display text-2xl tracking-wide text-foreground">
                      {h.v}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <a
                href="#performance"
                className="mt-10 inline-flex rounded-full border border-primary px-8 py-4 font-sans text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                View Performance
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
