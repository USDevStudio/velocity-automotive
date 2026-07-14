'use client'

import { Trophy } from 'lucide-react'
import { Reveal } from './reveal'

const AWARDS = [
  { year: '2025', title: 'Hypercar of the Year', org: 'Geneva Motor Council' },
  { year: '2025', title: 'Best Design & Aerodynamics', org: 'International Auto Guild' },
  { year: '2024', title: 'Engineering Excellence', org: 'Global Performance Awards' },
  { year: '2024', title: 'Innovation in Hybrid Power', org: 'Automotive Futures' },
]

const MARQUEE = ['LAMBORGHINI-CLASS', 'PAGANI CRAFT', 'BUGATTI SPEED', 'LE MANS DNA', 'CARBON FORGED', 'HAND-BUILT']

export function Awards() {
  return (
    <section id="awards" className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center">
          <p className="font-sans text-xs tracking-[0.4em] text-primary">AWARDS &amp; RECOGNITION</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-5xl leading-[0.9] tracking-tight text-balance sm:text-7xl">
            CELEBRATED <span className="text-gradient-gold">WORLDWIDE</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          {AWARDS.map((a, i) => (
            <Reveal key={a.title} delay={0.06 * i}>
              <div className="group flex items-center gap-6 rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-primary/50">
                <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Trophy className="size-7" />
                </div>
                <div>
                  <div className="font-sans text-xs tracking-widest text-primary">{a.year}</div>
                  <div className="mt-1 font-display text-2xl tracking-wide text-foreground">
                    {a.title}
                  </div>
                  <div className="font-sans text-sm text-muted-foreground">{a.org}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* marquee */}
      <div className="relative mt-20 flex overflow-hidden border-y border-border py-6">
        <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span
              key={i}
              className="font-display text-3xl tracking-widest text-muted-foreground/40 sm:text-4xl"
            >
              {m}
              <span className="ml-10 text-primary">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
