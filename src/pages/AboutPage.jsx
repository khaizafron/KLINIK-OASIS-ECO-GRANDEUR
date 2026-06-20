import React, { useEffect } from 'react'
import Navbar from '../components/Navbar'
import About from '../components/About'
import Trust from '../components/Trust'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar always in white/scrolled state on non-homepages */}
      <Navbar />
      
      {/* Decorative header */}
      <div className="bg-gradient-to-r from-primary-950 via-primary-900 to-[#104870] text-white pt-28 pb-12 text-center relative overflow-hidden border-b border-primary-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#00A6A6]/20 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <span className="text-secondary-400 font-extrabold text-[10px] md:text-xs tracking-[0.3em] uppercase mb-2 block">
            Klinik Oasis Eco Grandeur (24 Jam)
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white mb-2 uppercase">
            About Our Practice
          </h1>
          <p className="text-slate-300 text-xs md:text-sm max-w-xl mx-auto font-medium">
            24-hour general family healthcare, certified vaccinations, pregnancy wellness, and panel accessibility.
          </p>
        </div>
      </div>

      <main className="relative z-10 bg-white">
        <About />
        <Trust />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
