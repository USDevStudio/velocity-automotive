'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import { Reveal } from './reveal'

export function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full opacity-30 blur-[120px]"
        style={{ background: 'radial-gradient(circle, oklch(0.86 0.19 95 / 0.3), transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-4xl px-6">
        <Reveal className="text-center">
          <p className="font-sans text-xs tracking-[0.4em] text-primary">RESERVE YOURS</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-5xl leading-[0.9] tracking-tight text-balance sm:text-7xl">
            BEGIN THE <span className="text-gradient-gold">JOURNEY</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg font-sans text-muted-foreground text-pretty">
            Submit your details and a Velocity specialist will contact you to arrange
            a private viewing and configuration.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
            }}
            className="glass mt-12 rounded-3xl p-8 sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full Name" id="name" placeholder="Jane Doe" />
              <Field label="Email" id="email" type="email" placeholder="jane@example.com" />
              <Field label="Phone" id="phone" placeholder="+1 555 000 0000" />
              <Field label="Preferred Dealer" id="dealer" placeholder="Monaco" />
            </div>
            <div className="mt-5">
              <label htmlFor="msg" className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                Message
              </label>
              <textarea
                id="msg"
                rows={4}
                placeholder="Tell us about your dream configuration…"
                className="mt-2 w-full resize-none rounded-xl border border-input bg-background/60 px-4 py-3 font-sans text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
              />
            </div>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-4 font-sans text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] glow-gold"
            >
              {sent ? (
                <>
                  <Check className="size-5" /> Request Received
                </>
              ) : (
                'Request a Private Viewing'
              )}
            </motion.button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Field({
  label,
  id,
  type = 'text',
  placeholder,
}: {
  label: string
  id: string
  type?: string
  placeholder?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-input bg-background/60 px-4 py-3 font-sans text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
      />
    </div>
  )
}
