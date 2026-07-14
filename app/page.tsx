'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { LoadingScreen } from '@/components/velocity/loading-screen'
import { Navbar } from '@/components/velocity/navbar'
import { Hero } from '@/components/velocity/hero'
import { Featured } from '@/components/velocity/featured'
import { Specs } from '@/components/velocity/specs'
import { Gallery } from '@/components/velocity/gallery'
import { Awards } from '@/components/velocity/awards'
import { Testimonials } from '@/components/velocity/testimonials'
import { Dealers } from '@/components/velocity/dealers'
import { Contact } from '@/components/velocity/contact'
import { Footer } from '@/components/velocity/footer'
import { BackToTop } from '@/components/velocity/back-to-top'
import { CursorGlow } from '@/components/velocity/atmosphere'

export default function Page() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
  }, [loading])

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <CursorGlow />
      <Navbar />
      <BackToTop />

      <AnimatePresence>
        {!loading && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative"
          >
            <Hero />
            <Featured />
            <Specs />
            <Gallery />
            <Awards />
            <Testimonials />
            <Dealers />
            <Contact />
            <Footer />
          </motion.main>
        )}
      </AnimatePresence>
    </>
  )
}
