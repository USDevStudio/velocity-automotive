'use client'

import { MapPin, Phone } from 'lucide-react'
import { Reveal } from './reveal'

const DEALERS = [
  { city: 'Monaco', addr: 'Boulevard Albert 1er, 98000', tel: '+377 93 00 12 12' },
  { city: 'Dubai', addr: 'Sheikh Zayed Road, DIFC', tel: '+971 4 555 0199' },
  { city: 'Los Angeles', addr: '9200 Sunset Blvd, West Hollywood', tel: '+1 310 555 0142' },
  { city: 'Tokyo', addr: 'Minato City, Roppongi Hills', tel: '+81 3 5555 0177' },
  { city: 'London', addr: '1 Berkeley Square, Mayfair', tel: '+44 20 7555 0163' },
  { city: 'Milan', addr: 'Via Monte Napoleone, 20121', tel: '+39 02 5555 0188' },
]

export function Dealers() {
  return (
    <section id="dealers" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="font-sans text-xs tracking-[0.4em] text-primary">FLAGSHIP DEALERS</p>
          <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[0.9] tracking-tight text-balance sm:text-7xl">
            FIND YOUR <span className="text-gradient-gold">ATELIER</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {DEALERS.map((d, i) => (
            <Reveal key={d.city} delay={0.05 * i}>
              <div className="group h-full bg-card p-8 transition-colors hover:bg-secondary">
                <div className="flex items-center gap-3 text-primary">
                  <MapPin className="size-5" />
                  <span className="font-display text-3xl tracking-wide text-foreground">
                    {d.city}
                  </span>
                </div>
                <p className="mt-4 font-sans text-sm text-muted-foreground">{d.addr}</p>
                <p className="mt-3 flex items-center gap-2 font-sans text-sm text-foreground/80">
                  <Phone className="size-4 text-primary" />
                  {d.tel}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
