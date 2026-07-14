'use client'

import { Quote } from 'lucide-react'
import { Reveal } from './reveal'

const QUOTES = [
  {
    text: 'Nothing prepared me for the Aurora GT. It is the closest thing to flight while still touching the ground. An absolute triumph of engineering.',
    name: 'Marcus Vane',
    role: 'Collector, Monaco',
  },
  {
    text: 'The craftsmanship is on another level. Every stitch, every carbon weave — obsessive perfection. Velocity has raised the bar for the entire industry.',
    name: 'Elena Rossi',
    role: 'Motorsport Journalist',
  },
  {
    text: 'I own six hypercars. The Velocity is the one that lives in my dreams. Cinematic in every sense of the word.',
    name: 'Kenji Arata',
    role: 'Private Owner, Tokyo',
  },
]

export function Testimonials() {
  return (
    <section className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center">
          <p className="font-sans text-xs tracking-[0.4em] text-primary">TESTIMONIALS</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-5xl leading-[0.9] tracking-tight text-balance sm:text-7xl">
            WORDS FROM THE <span className="text-gradient-gold">FEW</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {QUOTES.map((q, i) => (
            <Reveal key={q.name} delay={0.08 * i}>
              <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-2 hover:border-primary/40">
                <Quote className="size-8 text-primary" />
                <blockquote className="mt-6 flex-1 font-sans text-base leading-relaxed text-foreground/90 text-pretty">
                  {q.text}
                </blockquote>
                <figcaption className="mt-8 border-t border-border pt-5">
                  <div className="font-display text-xl tracking-wide text-foreground">{q.name}</div>
                  <div className="font-sans text-sm text-muted-foreground">{q.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
