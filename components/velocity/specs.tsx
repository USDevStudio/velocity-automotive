'use client'

import { Gauge, Zap, Timer, Wind } from 'lucide-react'
import { Reveal } from './reveal'
import { Counter } from './counter'

const STATS = [
  { icon: Zap, value: 1180, suffix: ' HP', label: 'Maximum Power', decimals: 0 },
  { icon: Timer, value: 2.3, suffix: 's', label: '0 – 100 km/h', decimals: 1 },
  { icon: Gauge, value: 372, suffix: ' km/h', label: 'Top Speed', decimals: 0 },
  { icon: Wind, value: 1.9, suffix: ' G', label: 'Peak Cornering', decimals: 1 },
]

export function Specs() {
  return (
    <section id="performance" className="relative overflow-hidden py-28 md:py-40">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[120px]"
        style={{ background: 'radial-gradient(circle, oklch(0.86 0.19 95 / 0.25), transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="text-center">
          <p className="font-sans text-xs tracking-[0.4em] text-primary">PERFORMANCE SPECS</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-5xl leading-[0.9] tracking-tight text-balance sm:text-7xl">
            NUMBERS THAT <span className="text-gradient-gold">DEFY BELIEF</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {STATS.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal key={s.label} delay={0.08 * i}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-2 hover:border-primary/50 hover:glow-gold">
                  <Icon className="size-8 text-primary" />
                  <div className="mt-8 font-display text-5xl tracking-tight text-foreground sm:text-6xl">
                    <Counter to={s.value} decimals={s.decimals} />
                    <span className="text-primary">{s.suffix}</span>
                  </div>
                  <div className="mt-2 font-sans text-sm tracking-wide text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
