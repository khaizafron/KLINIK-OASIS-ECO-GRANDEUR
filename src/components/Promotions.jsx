import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Tag, ArrowRight, Sparkles, Clock, Percent, Shield, Zap } from 'lucide-react'
import BorderGlow from '../components/ui/BorderGlow'
import { getWaLink } from "../utils/whatsapp"

const promos = [
  {
    title: 'Oasis Basic Screening',
    subtitle: 'Saringan Kesihatan Asas',
    price: 'RM68',
    range: 'Only RM68',
    tag: 'ESSENTIAL',
    color: 'from-[#0F4C81] to-[#00A6A6]',
    desc: 'Saringan kesihatan asas merangkumi saringan fizikal am, tekanan darah, saringan air kencing (UFEME) dan rundingan asas.',
    expiry: 'Kesejahteraan Asas',
    icon: Shield
  },
  {
    title: 'Pre-Employment Medical',
    subtitle: 'Saringan Pra-Pekerjaan',
    price: 'RM80',
    range: 'Hubungi Kami',
    tag: 'REQUIRED',
    color: 'from-emerald-600 via-teal-600 to-[#0F4C81]',
    desc: 'Pemeriksaan fizikal dan saringan urin rasmi sebelum melapor diri bekerja, lengkap bersama laporan perubatan yang ditandatangani Doktor bertauliah.',
    expiry: 'Selesai Pantas',
    icon: Sparkles
  },
  {
    title: 'Oasis Executive Screening',
    subtitle: 'Saringan Eksekutif',
    price: 'RM290',
    range: 'Only RM290',
    tag: 'POPULAR',
    color: 'from-[#00A6A6] to-emerald-500',
    desc: 'Profil darah penuh (FBC), fungsi ginjal & hati, sistem lipid (kolesterol), saringan gout, profil kencing manis (HbA1c) dan konsultasi terperinci.',
    expiry: 'Paling Komprehensif',
    icon: Zap
  },
  {
    title: 'Women’s Health Screening',
    subtitle: 'Saringan Wanita',
    price: 'RM180',
    range: 'Dari RM150',
    tag: 'WOMEN CARE',
    color: 'from-[#0F4C81] to-slate-700',
    desc: 'Saringan kesihatan khusus wanita termasuk pemeriksaan fizikal sistemik, antenatal monitoring, ultrasound kandungan bersama Dr. Teanmulie.',
    expiry: 'Mesra & Privasi',
    icon: Clock
  },
]

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)')
    const update = () => setIsMobile(mediaQuery.matches)
    update()

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', update)
      return () => mediaQuery.removeEventListener('change', update)
    }

    mediaQuery.addListener(update)
    return () => mediaQuery.removeListener(update)
  }, [])

  return isMobile
}

export default function Promotions() {
  const isMobile = useIsMobile()

  return (
    <section id="promotions" className="py-24 bg-slate-50 overflow-hidden border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* HEADER */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 border border-primary-200 mb-4 animate-pulse">
            <Percent size={12} className="text-secondary-500" />
            <span className="text-primary-800 font-bold text-[10px] tracking-widest uppercase">Rates & Wellness Packages</span>
          </div>

          <h2 className="section-title">
            Health Screening & <span className="text-gradient">Promotions</span>
          </h2>

          <p className="section-subtitle">
            Nikmati pakej saringan kesihatan berkualiti tinggi dengan kadar mesra komuniti di Klinik Oasis Eco Grandeur (24 Jam) bagi memelihara kesejahteraan keluarga anda.
          </p>
        </div>

        {/* PROMOS GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {promos.map((promo, i) => {
            const Icon = promo.icon
            const waLink = getWaLink(`Hello, I am interested in seeking more details for the screening package: ${promo.title} at Klinik Oasis Eco Grandeur.`)

            const cardContent = (
              <div className="flex flex-col h-full rounded-[2rem] overflow-hidden bg-white border border-neutral-200/80 shadow-sm hover:shadow-xl transition-all duration-300">
                {/* Header segment of the card */}
                <div className={`relative bg-gradient-to-br ${promo.color} p-6 text-white overflow-hidden shrink-0`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-xl pointer-events-none" />
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <span className="bg-white/10 text-white text-[9px] font-black px-2.5 py-1 rounded border border-white/20 tracking-wider">
                        {promo.tag}
                      </span>
                      <Icon size={18} className="text-white/70" />
                    </div>

                    <h3 className="font-extrabold text-lg leading-tight mb-1">
                      {promo.title}
                    </h3>

                    <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest mb-3">
                      {promo.subtitle}
                    </p>

                    <div className="text-white text-2xl font-black">
                      {promo.range}
                    </div>
                  </div>
                </div>

                {/* Ticket separation dash line */}
                <div className="relative h-4 bg-white flex items-center justify-between shrink-0">
                  <div className="absolute left-0 w-2 h-4 bg-slate-50 rounded-r-full border-r border-neutral-200" />
                  <div className="w-full border-t-2 border-dashed border-neutral-150 mx-3" />
                  <div className="absolute right-0 w-2 h-4 bg-slate-50 rounded-l-full border-l border-neutral-200" />
                </div>

                {/* Body paragraph */}
                <div className="p-6 flex flex-col flex-1 bg-white justify-between">
                  <p className="text-neutral-500 text-xs leading-relaxed mb-6">
                    {promo.desc}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-neutral-100 mt-auto">
                    <div className="flex items-center gap-1.5 text-[#00A6A6]">
                      <Clock size={12} />
                      <span className="text-[9px] font-black uppercase tracking-widest">
                        {promo.expiry}
                      </span>
                    </div>

                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-lg bg-primary-100 text-primary-900 flex items-center justify-center hover:bg-secondary-500 hover:text-white transition duration-300 shadow-sm"
                      aria-label={promo.title}
                    >
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            )

            return (
              <div key={promo.title} className="h-full">
                {isMobile ? (
                  cardContent
                ) : (
                  <BorderGlow
                    borderRadius={32}
                    glowColor="15 76 129"
                    backgroundColor="#ffffff"
                    glowRadius={80}
                    glowIntensity={60}
                    animated
                    colors={['#0F4C81', '#00A6A6']}
                    className="h-full"
                  >
                    {cardContent}
                  </BorderGlow>
                )}
              </div>
            )
          })}
        </div>

        {/* Bottom Campaign CTA Footer banner */}
        <div className="mt-16 p-1 bg-gradient-to-r from-[#0F4C81] via-[#00A6A6] to-[#0F4C81] rounded-[2.5rem] shadow-sm">
          <div className="bg-white rounded-[2.4rem] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h4 className="text-xl md:text-2xl font-extrabold text-primary-950 mb-1">Need a Custom Tailored Screening?</h4>
              <p className="text-neutral-500 text-sm">Rundingan profesional dengan Dr. Teanmulie A/P Ramasamy untuk saringan kesihatan keluarga dan penyakit kronik secara terperinci.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
              <a 
                href={getWaLink("Hello, we would like to consult on health screening packages at Klinik Oasis Eco Grandeur.")}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-xl font-bold text-xs tracking-wider text-center"
              >
                WHATSAPP NOW
              </a>
              <a 
                href="#services"
                className="bg-neutral-100 hover:bg-neutral-200 text-neutral-800 px-8 py-4 rounded-xl font-bold text-xs tracking-wider text-center"
              >
                VIEW ALL SERVICES
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
