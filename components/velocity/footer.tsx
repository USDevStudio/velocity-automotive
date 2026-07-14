'use client'

// Velocity luxury footer
import { Send, Rss, Share2, Globe } from 'lucide-react'

const COLS = [
  { title: 'Models', links: ['Aurora GT', 'Aurora Roadster', 'Tempest SV', 'Heritage Series'] },
  { title: 'Company', links: ['About', 'Craftsmanship', 'Motorsport', 'Careers'] },
  { title: 'Owners', links: ['Concierge', 'Service', 'Warranty', 'Community'] },
]

const SOCIALS = [Send, Rss, Share2, Globe]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border">
      {/* giant watermark */}
      <div
        aria-hidden
        className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[24vw] leading-none tracking-tighter text-foreground/[0.04]"
      >
        VELOCITY
      </div>

      <div className="mx-auto -mt-[8vw] max-w-7xl px-6 pb-12">
        <div className="grid gap-12 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <div className="font-display text-3xl tracking-widest text-gradient-gold">VELOCITY</div>
            <p className="mt-4 max-w-xs font-sans text-sm leading-relaxed text-muted-foreground text-pretty">
              Hand-built hypercars for those who refuse the ordinary. Designed in Italy,
              engineered for eternity.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((c) => (
            <div key={c.title}>
              <div className="font-sans text-xs uppercase tracking-widest text-primary">{c.title}</div>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="font-sans text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="font-sans text-xs text-muted-foreground">
            © {new Date().getFullYear()} Velocity Automobili. All rights reserved.
          </p>
          <div className="flex gap-6 font-sans text-xs text-muted-foreground">
            <a href="#" className="transition-colors hover:text-foreground">Privacy</a>
            <a href="#" className="transition-colors hover:text-foreground">Terms</a>
            <a href="#" className="transition-colors hover:text-foreground">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
