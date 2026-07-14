'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Reveal } from './reveal'

const SHOTS = [
  { src: '/velocity-gallery-4.png', alt: 'Yellow hypercar on a coastal road at dusk', span: 'md:col-span-2 md:row-span-2' },
  { src: '/velocity-gallery-1.png', alt: 'Front headlight and carbon fiber detail', span: '' },
  { src: '/velocity-gallery-5.png', alt: 'Forged alloy wheel and gold brake caliper', span: '' },
  { src: '/velocity-gallery-3.png', alt: 'Luxury cockpit interior', span: 'md:col-span-2' },
  { src: '/velocity-gallery-2.png', alt: 'Rear three-quarter with glowing tail lights', span: 'md:col-span-2' },
]

export function Gallery() {
  return (
    <section id="gallery" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="font-sans text-xs tracking-[0.4em] text-primary">CINEMATIC GALLERY</p>
          <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[0.9] tracking-tight text-balance sm:text-7xl">
            EVERY ANGLE <span className="text-gradient-gold">IS A MASTERPIECE</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-4">
          {SHOTS.map((s, i) => (
            <motion.figure
              key={s.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden rounded-2xl border border-border ${s.span}`}
            >
              <Image
                src={s.src || '/placeholder.svg'}
                alt={s.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-30" />
              <figcaption className="absolute bottom-4 left-4 translate-y-2 font-sans text-sm text-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {s.alt}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
