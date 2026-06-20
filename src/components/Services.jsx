import React, { useState, useEffect, useRef } from 'react'
import { 
  ArrowRight, 
  Stethoscope, 
  Baby, 
  FlaskConical, 
  X, 
  CheckCircle2, 
  MessageCircle, 
  Calendar, 
  HeartPulse, 
  UserCheck, 
  Sparkles,
  ChevronRight,
  Info,
  Loader2,
  ShieldCheck
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import { getWaLink } from '../utils/whatsapp'

const BOOKING_URL = getWaLink("Hello, I am interested in booking an appointment or medical consultation at Klinik Oasis Eco Grandeur (24 Jam).")

export const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')

export const getServiceSlug = (service) => service?.slug || (service?.name ? slugify(service.name) : '')

const parsePriceValue = (price) => {
  if (!price) return null

  const normalized = String(price).trim().toUpperCase()
  if (normalized === 'PERCUMA' || normalized === 'FREE') {
    return 0
  }

  const match = normalized.match(/[\d,.]+/)
  if (!match) return null

  return Number(match[0].replace(/,/g, ''))
}

const formatPriceValue = (value) => {
  if (value === null || Number.isNaN(value)) return ''
  if (value === 0) return 'FREE'
  return `RM${value}`
}

export const getLowestPrice = (service) => {
  const prices = []

  if (service?.price) {
    const value = parsePriceValue(service.price)
    if (value !== null) prices.push(value)
  }

  service?.options?.forEach((opt) => {
    const value = parsePriceValue(opt.price)
    if (value !== null) prices.push(value)
  })

  service?.groups?.forEach((group) => {
    group.items?.forEach((item) => {
      const value = parsePriceValue(item.price)
      if (value !== null) prices.push(value)
    })
  })

  if (!prices.length) return ''

  return formatPriceValue(Math.min(...prices))
}

export const categories = [
  {
    icon: Stethoscope,
    label: 'GENERAL TREATMENT',
    color: 'from-[#0F4C81] to-[#00A6A6]',
    services: [
      {
        id: 'rawatan-umum',
        slug: 'rawatan-umum',
        type: 'multi',
        name: 'General Medicine & Chronic Illness',
        image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
        desc: 'General consultations for daily family medical checkups, acute disease management, and careful monitoring of chronic illnesses.',
        for: 'All age groups',
        benefits: ['In-depth clinical diagnosis', 'KKM-registered medication prescriptions', 'Regular follow-up inspections & care'],
        options: [
          {
            name: 'General Medicine Consultation',
            desc: 'Physical checks and treatment of fever, cough, cold, respiratory struggles, and asthma.',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin menempah slot untuk Konsultasi Perubatan Am.')
          },
          {
            name: 'Chronic Illness Treatment',
            desc: 'Long-term monitoring of Diabetes, Hypertension (High Blood Pressure), and High Cholesterol.',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin membuat temu janji pemantauan penyakit kronik.')
          },
          {
            name: 'Nebulizer Consultation Package',
            desc: 'Relief for acute asthma or heavy tightness of the chest under medical supervision.',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin datang untuk rawatan Nebulizer.')
          },
          {
            name: 'Regular Family Health Check',
            desc: 'Continuous family healthcare consultations, lifestyle advice, and wellness coaching.',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin membuat saringan kesihatan keluarga.')
          }
        ]
      }
    ]
  },
  {
    icon: UserCheck,
    label: 'HEALTH SCREENING',
    color: 'from-[#0F4C81] to-teal-600',
    services: [
      {
        id: 'saringan-pekerjaan',
        slug: 'saringan-pekerjaan',
        type: 'multi',
        name: 'Oasis Wellness & Health Screenings',
        image: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&q=80&w=800',
        desc: 'Proactive medical screenings suited to identify risks early, enabling reliable lifestyle planning and family health safety.',
        for: 'Families, individuals, elderly residents & working adults',
        benefits: ['Comprehensive lab panels', 'Clear explanation of results by the doctor', 'Affordable rates starting from RM68'],
        options: [
          {
            name: 'Oasis Basic Screening',
            desc: 'Essential vital metrics evaluation, clinical checkup, and expert doctor consultation.',
            price: 'RM68',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin menempah pakej Oasis Basic Screening (RM68).')
          },
          {
            name: 'Pre-Employment Medical Check-Up',
            desc: 'Official medical inspection required for pre-employment approvals including urine microscopy (UFEME).',
            price: 'RM80',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin menempah slot Pre-Employment Medical Check-Up.')
          },
          {
            name: 'Oasis Executive Screening',
            desc: 'Full blood profile, lipid analysis, comprehensive liver markers, diabetic HbA1c, and a cardiac ECG check.',
            price: 'RM290',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin menempah pakej Oasis Executive Screening (RM290).')
          }
        ]
      }
    ]
  },
  {
    icon: FlaskConical,
    label: 'DIAGNOSTICS',
    color: 'from-emerald-600 to-[#00A6A6]',
    services: [
      {
        id: 'diagnostik',
        slug: 'diagnostik',
        type: 'multi',
        name: 'In-Clinic Rapid Diagnostic Tests',
        image: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&q=80&w=800',
        desc: 'Fast, reliable diagnostic capabilities directly in-office to check body parameters and cardiogram paths.',
        for: 'All patients requiring fast-tracked diagnostic checkups',
        benefits: ['Immediate ECG readouts', 'In-clinic lab analysis of urine', 'Instant verification of glucose and vital indices'],
        options: [
          {
            name: 'Cardiac ECG Test (Electrocardiogram)',
            desc: 'Evaluating heart rhythm, cardiovascular paths, chest soreness indicators, and arrhythmia risks.',
            price: 'RM40',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin membuat ujian jantung ECG (RM40).')
          },
          {
            name: 'Urine Dipstick & Analysis',
            desc: 'Rapid screening for urinary tract infections (UTI), protein trace, or urine sugar leaks.',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin melakukan ujian air kencing.')
          },
          {
            name: 'Instant Glucometer Glucose Check',
            desc: 'Quick blood sugar measurements for daily monitoring or diabetic wellness reviews.',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin tahu paras gula dalam darah.')
          }
        ]
      }
    ]
  },
  {
    icon: HeartPulse,
    label: 'PREVENTION',
    color: 'from-pink-600 to-red-500',
    services: [
      {
        id: 'vaksinasi',
        slug: 'vaksinasi',
        type: 'multi',
        name: 'Immunizations & Preventive Vaccines',
        image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
        desc: 'Keeping you and your family protected against harmful viruses through KKM-registered immunizations.',
        for: 'Food handlers, kids, elderly citizens & adults',
        benefits: ['KKM-registered vaccinations', 'Cold-chain vaccine preservation standards', 'Issuance of official immunization cards'],
        options: [
          {
            name: 'Adult Seasonal Influenza Vaccine',
            desc: 'Quadrivalent flu protection defending from respiratory viruses (highly recommended annually).',
            price: 'RM85',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin mendapatkan suntikan vaksin Influenza (RM85).')
          },
          {
            name: 'Anti-Tetanus Immunization',
            desc: 'Crucial kancing gigi emergency prevention following physical injuries or metal wounds.',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin mendapatkan perlindungan vaksin Tetanus.')
          }
        ]
      }
    ]
  },
  {
    icon: Baby,
    label: 'MOTHER & CHILD',
    color: 'from-blue-600 to-blue-400',
    services: [
      {
        id: 'kesihatan-keluarga',
        slug: 'kesihatan-keluarga',
        type: 'multi',
        name: 'Maternal & Children\'s Welfare',
        image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=800',
        desc: 'Ensuring safe paths for children and mothers through gentle consultations and pregnancy evaluations.',
        for: 'Expectant mothers, babies, growing toddlers & women',
        benefits: ['Careful maternal screenings', 'Infant developmental reviews', 'Empathetic environment for kids and parents'],
        options: [
          {
            name: 'Maternal Antenatal Check-Up',
            desc: 'Regular pregnancy monitoring checking vital charts, fetal development, and maternal hemoglobin.',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin menempah slot Saringan Ibu Mengandung (Antenatal).')
          },
          {
            name: 'Children & Pediatric General Treatment',
            desc: 'Gentle checkups and treatments for fever, flu, digestion, rashes, or asthma in toddlers and infants.',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin merujuk kesihatan anak saya.')
          },
          {
            name: 'Family Planning & Women Wellness',
            desc: 'Guidance on family planning (contraceptive consultation), Pap Smear saringan cancer, and women\'s clinical care.',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin rundingan Khidmat Perancang / Pap Smear.')
          }
        ]
      }
    ]
  },
  {
    icon: Sparkles,
    label: 'SPECIAL PROCEDURES',
    color: 'from-amber-500 to-orange-400',
    services: [
      {
        id: 'prosedur-khas',
        slug: 'prosedur-khas',
        type: 'multi',
        name: 'Wound Care, Minor Surgeries & Procedures',
        image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800',
        desc: 'Surgical out-point procedures completed under high sterile conditions and localized anesthesia.',
        for: 'Patients with physical minor trauma or localized conditions requiring minor surgical care',
        benefits: ['Strict sterility standards', 'High-grade local anesthetic usage', 'Safe wound dressing and suture treatment'],
        options: [
          {
            name: 'Sterile Wound Suture & Dressing Care',
            desc: 'Clinical disinfection, wound stitching (lacerations), professional sutures removal, and wound care dressings.',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin menempah slot untuk Cuci Luka / Jahit Luka.')
          },
          {
            name: 'Abscess Incision & Drainage (Belah Bisul)',
            desc: 'Surgical intervention for draining skin abscesses or painful boils under safe anesthesia.',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin rawatan membuang / belah bisul (I&D).')
          },
          {
            name: 'Minor Skin Excision',
            desc: 'Removal of benign cysts, skin growths, milia, and other localized minor surgeries details.',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin rundingan Pembedahan Kecil klinik.')
          },
          {
            name: 'Ear Syringing (Irrigation)',
            desc: 'Safe flushing of accumulated ear wax (impacted cerumen) using clean, warm irrigation fluids to restore hearing.',
            bookingLink: getWaLink('Salam sejahtera Klinik Oasis Eco Grandeur, saya ingin menempah slot Cuci Telinga (Ear Syringing).')
          }
        ]
      }
    ]
  }
]

function ServiceModal({ service, onClose }) {
  const [isLoading, setIsLoading] = useState(true)
  const lowestPrice = service ? getLowestPrice(service) : null

  useEffect(() => {
    if (!service) return
    setIsLoading(true)
    const timer = setTimeout(() => setIsLoading(false), 500)
    return () => clearTimeout(timer)
  }, [service])

  useEffect(() => {
    if (!service) return

    const originalTitle = document.title
    const descriptionMeta = document.querySelector('meta[name="description"]')
    const originalDescription = descriptionMeta?.getAttribute('content')
    const nextDescription =
      service.desc.length > 150 ? `${service.desc.slice(0, 147)}...` : service.desc

     document.title = `${service.name} | Klinik Oasis Eco Grandeur (24 Jam)`
    descriptionMeta?.setAttribute('content', nextDescription)

    return () => {
      document.title = originalTitle
      if (descriptionMeta && originalDescription !== null) {
        descriptionMeta.setAttribute('content', originalDescription)
      }
    }
  }, [service])

  return (
    <AnimatePresence>
      {service && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-start justify-center pt-6 md:pt-16 px-4 bg-sky-950/60 backdrop-blur-md overflow-y-auto pb-10"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 40, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-white rounded-[2rem] md:rounded-[2.5rem] w-full max-w-5xl shadow-2xl overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
          {isLoading ? (
            <div className="h-[400px] md:h-[500px] flex flex-col items-center justify-center gap-4">
              <Loader2 className="w-10 h-10 text-primary-500 animate-spin" />
              <p className="text-neutral-400 font-bold text-xs uppercase tracking-widest">Loading Details...</p>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row h-full max-h-[90vh] lg:max-h-[85vh]">
              {/* LEFT SIDE: CONTENT */}
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                {/* HERO SECTION */}
                <div className="relative h-32 md:h-48 lg:h-80">
                  <img 
                    src={service.image} 
                    alt={service.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 p-4 md:p-8 lg:p-10">
                    <span className="inline-block px-3 py-1 bg-gradient-to-r from-[#0F4C81] to-[#00A6A6] text-white text-[8px] md:text-[9px] lg:text-[10px] font-black rounded-full uppercase tracking-widest mb-1 md:mb-3">
                      {service.type === 'multi' || service.type === 'grouped' ? 'Core Package' : 'Focused Treatment'}
                    </span>
                    <h3 className="text-lg md:text-2xl lg:text-3xl font-bold text-primary-950 leading-tight uppercase">
                      {service.name}
                    </h3>
                    {lowestPrice && (
                      <p className="mt-2 inline-flex items-center px-3 py-1 rounded-full bg-white/90 text-primary-900 text-[10px] md:text-xs font-black uppercase tracking-widest border border-neutral-150">
                        Rates starting from {lowestPrice}
                      </p>
                    )}
                  </div>
                  
                  {/* CLOSE BUTTON MOBILE */}
                  <button 
                    onClick={onClose}
                    className="lg:hidden absolute top-4 right-4 z-30 w-10 h-10 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="p-4 md:p-8 lg:p-10 space-y-6 md:space-y-10">
                  {/* DESCRIPTION */}
                  <section>
                    <h4 className="text-[10px] md:text-xs font-black text-[#00A6A6] uppercase tracking-[0.2em] mb-2 md:mb-4 flex items-center gap-2">
                      <Info size={14} />
                      About this Service
                    </h4>
                    <p className="text-neutral-600 text-xs md:text-base leading-relaxed">
                      {service.desc}
                    </p>
                  </section>

                  {/* SERVICE LIST / DETAILS */}
                  {service.type === 'single' ? (
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-[10px] md:text-xs font-black text-[#0F4C81] uppercase tracking-widest mb-4">Benefits</h4>
                        <ul className="space-y-3">
                          {service.benefits.map((b) => (
                            <li key={b} className="flex gap-3 text-neutral-600 text-sm md:text-base font-medium">
                              <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-[10px] md:text-xs font-black text-[#0F4C81] uppercase tracking-widest mb-4">Process</h4>
                        <div className="space-y-4">
                          {service.steps.map((step, i) => (
                            <div key={step} className="flex items-center gap-4">
                              <div className="w-8 h-8 bg-neutral-50 text-primary-500 rounded-xl flex items-center justify-center text-xs font-black border border-neutral-200">
                                {i + 1}
                              </div>
                              <p className="text-neutral-600 text-sm md:text-base font-semibold">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : service.type === 'grouped' ? (
                    <div className="space-y-10 md:space-y-12">
                      {service.groups.map((group) => (
                        <section key={group.title}>
                          <h4 className="text-[10px] md:text-xs font-black text-[#0F4C81] uppercase tracking-widest mb-4 md:mb-6 flex items-center gap-2">
                            <div className="w-1.5 h-4 bg-gradient-to-r from-[#0F4C81] to-[#00A6A6] rounded-full" />
                            {group.title}
                          </h4>
                          <div className="grid gap-4">
                            {group.items.map((opt) => (
                              <div 
                                key={opt.name}
                                className="group p-4 md:p-5 bg-neutral-50 rounded-[1.5rem] md:rounded-[2rem] border border-neutral-150 hover:border-primary-200 hover:bg-white hover:shadow-xl hover:shadow-primary-900/5 transition-all duration-300"
                              >
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
                                  <div className="flex-1">
                                    <h5 className="font-black text-primary-950 text-sm md:text-lg group-hover:text-primary-500 transition-colors mb-1">{opt.name}</h5>
                                    <p className="text-neutral-500 text-[10px] md:text-sm leading-relaxed mb-2 md:mb-3">{opt.desc}</p>
                                    {opt.suitable && (
                                      <div className="flex items-center gap-2">
                                        <span className="text-[8px] md:text-[9px] font-black text-primary-600 bg-primary-50 px-2 py-0.5 rounded uppercase tracking-wider border border-primary-100">Suitable For:</span>
                                        <span className="text-[10px] md:text-xs font-bold text-neutral-600">{opt.suitable}</span>
                                      </div>
                                    )}
                                  </div>
                                  <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between gap-3 md:gap-4 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-neutral-100">
                                    {opt.price ? (
                                      <div className="text-left md:text-right">
                                        <p className="text-sm md:text-xl font-black text-secondary-600">{opt.price}</p>
                                      </div>
                                    ) : null}
                                    <div className="flex gap-2 w-full sm:w-auto">
                                      <a 
                                        href={opt.bookingLink || BOOKING_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 sm:flex-none px-3 md:px-4 py-2 md:py-2.5 bg-white border border-neutral-200 text-primary-600 hover:bg-primary-50 hover:border-primary-200 rounded-xl flex items-center justify-center gap-2 transition-all text-[9px] md:text-[10px] font-black uppercase tracking-widest"
                                      >
                                        <MessageCircle size={14} className="text-emerald-500" />
                                        INQUIRE
                                      </a>
                                      <a 
                                        href={opt.bookingLink || BOOKING_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 sm:flex-none px-4 md:px-5 py-2 md:py-2.5 bg-[#0F4C81] text-white text-[9px] md:text-[10px] font-black rounded-xl hover:bg-[#00A6A6] hover:shadow-lg transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
                                      >
                                        BOOK NOW
                                        <ChevronRight size={14} />
                                      </a>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </section>
                      ))}
                    </div>
                  ) : (
                    <section>
                      <h4 className="text-[10px] md:text-xs font-black text-primary-950 uppercase tracking-widest mb-6">Available Options</h4>
                      <div className="grid gap-4">
                        {service.options.map((opt) => (
                          <div 
                            key={opt.name}
                            className="group p-4 md:p-5 bg-neutral-50 rounded-[1.5rem] md:rounded-[2rem] border border-neutral-150 hover:border-[#00A6A6] hover:bg-white hover:shadow-xl hover:shadow-[#0F4C81]/5 transition-all duration-300"
                          >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
                              <div className="flex-1">
                                <h5 className="font-black text-primary-950 text-sm md:text-lg group-hover:text-primary-500 transition-colors mb-1">{opt.name}</h5>
                                <p className="text-neutral-500 text-[10px] md:text-sm leading-relaxed mb-2 md:mb-3">{opt.desc}</p>
                                {opt.suitable && (
                                  <div className="flex items-center gap-2">
                                    <span className="text-[8px] md:text-[9px] font-black text-primary-600 bg-primary-50 px-2 py-0.5 rounded uppercase tracking-wider border border-primary-100">Suitable For:</span>
                                    <span className="text-[10px] md:text-xs font-bold text-neutral-600">{opt.suitable}</span>
                                  </div>
                                )}
                              </div>
                              <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between gap-3 md:gap-4 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-neutral-200">
                                {opt.price ? (
                                  <div className="text-left md:text-right">
                                    <p className="text-sm md:text-xl font-black text-secondary-600">{opt.price}</p>
                                  </div>
                                ) : null}
                                <div className="flex gap-2 w-full sm:w-auto">
                                  <a 
                                    href={opt.bookingLink || BOOKING_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 sm:flex-none px-3 md:px-4 py-2 md:py-2.5 bg-white border border-neutral-200 text-primary-600 hover:bg-primary-50 hover:border-primary-200 rounded-xl flex items-center justify-center gap-2 transition-all text-[9px] md:text-[10px] font-black uppercase tracking-widest"
                                  >
                                    <MessageCircle size={14} className="text-emerald-500" />
                                    INQUIRE
                                  </a>
                                  <a 
                                    href={opt.bookingLink || BOOKING_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 sm:flex-none px-4 md:px-5 py-2 md:py-2.5 bg-[#0F4C81] text-white text-[9px] md:text-[10px] font-black rounded-xl hover:bg-[#00A6A6] hover:shadow-lg transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
                                  >
                                    BOOK NOW
                                    <ChevronRight size={14} />
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </div>

              {/* RIGHT SIDE: CTA PANEL (Sticky on Desktop, Compact Footer on Mobile) */}
              <div className="w-full lg:w-[380px] bg-white lg:bg-neutral-50 border-t border-neutral-100 p-4 md:p-6 lg:p-10 flex flex-col justify-between shrink-0">
                <div className="space-y-8">
                  <div className="hidden lg:flex justify-end">
                    <button 
                      onClick={onClose}
                      className="w-12 h-12 bg-white border border-neutral-200 text-neutral-400 hover:text-primary-500 hover:border-primary-200 rounded-2xl flex items-center justify-center transition-all shadow-sm active:scale-95"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  <div className="space-y-4 lg:space-y-6">
                    <div className="lg:bg-white lg:p-6 lg:rounded-3xl lg:border lg:border-neutral-200/60 lg:shadow-sm">
                      <h5 className="hidden lg:block text-primary-950 font-black text-sm uppercase tracking-widest mb-4">Quick Actions</h5>
                      <div className="flex flex-row lg:flex-col gap-2 lg:gap-3 items-center">

                        {/* 🔥 BACK BUTTON (MOBILE ONLY) */}
                        <button
                          onClick={onClose}
                          className="lg:hidden w-10 h-10 rounded-full bg-slate-200 text-neutral-700 flex items-center justify-center shadow-md shrink-0"
                        >
                          ←
                        </button>

                        {/* TEMUJANJI */}
                        <a 
                          href={BOOKING_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 lg:w-full bg-[#0F4C81] hover:bg-[#00A6A6] text-white font-black py-3 md:py-3.5 lg:py-4 rounded-xl lg:rounded-2xl flex items-center justify-center gap-2 lg:gap-3 transition-all text-[8px] md:text-[10px] lg:text-xs tracking-widest uppercase"
                        >
                          <Calendar size={14} />
                          APPOINTMENT
                        </a>

                        {/* WHATSAPP */}
                        <a 
                          href={getWaLink(
                            `Hello Klinik Oasis Eco Grandeur, I would like to book an appointment or inquire further about the service: ${service.name}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 lg:w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black py-3 md:py-3.5 lg:py-4 rounded-xl lg:rounded-2xl flex items-center justify-center gap-2 lg:gap-3 transition-all text-[8px] md:text-[10px] lg:text-xs tracking-widest uppercase"
                        >
                          <MessageCircle size={14} />
                          WHATSAPP
                        </a>

                      </div>
                    </div>

                    <div className="hidden lg:flex items-center gap-4 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                      <div className="w-10 h-10 bg-emerald-500 text-white rounded-xl flex items-center justify-center shrink-0">
                        <ShieldCheck size={20} />
                      </div>
                      <div>
                        <p className="text-emerald-900 font-black text-[10px] uppercase tracking-widest">KKM Registered Clinic</p>
                        <p className="text-emerald-600/70 text-[9px] font-bold">Dr. Teanmulie A/P Ramasamy</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hidden lg:block mt-10 lg:mt-0 pt-6 border-t border-neutral-200/60 text-center">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Klinik Oasis Eco Grandeur © 2026</p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function Services() {
  const [selectedService, setSelectedService] = useState(null)

  const handleServiceClick = (service) => {
    setSelectedService(service)
  }

  return (
    <section id="services" className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <p className="text-[#00A6A6] font-bold text-[10px] md:text-xs tracking-[0.3em] uppercase mb-3">Clinical Core</p>
          <h2 className="section-title">
            Comprehensive Care <br className="md:hidden" />
            <span className="text-gradient">& Digital Diagnostics</span>
          </h2>
          <p className="section-subtitle">
            High-quality primary care extending from standard family treatments and maternal checkups to comprehensive OHD and corporate employee coverage.
          </p>
        </motion.div>

        <div className="space-y-20 md:space-y-32">
          {categories.map((cat, ci) => {
            const Icon = cat.icon
            return (
              <div key={cat.label}>
                {/* Category Header */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 md:gap-6 mb-8 md:mb-12"
                >
                  <div className={`w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br ${cat.color} rounded-2xl md:rounded-[2rem] flex items-center justify-center shadow-2xl shadow-primary-900/10 relative group`}>
                    <Icon size={24} className="text-white relative z-10 md:size-8" />
                    <div className="absolute inset-0 bg-white/20 rounded-2xl md:rounded-[2rem] scale-0 group-hover:scale-100 transition-transform duration-500" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-3xl font-black text-primary-950 tracking-tight uppercase">{cat.label}</h3>
                    <div className="h-1 md:h-1.5 w-12 md:w-16 bg-[#00A6A6] rounded-full mt-1 md:mt-2" />
                  </div>
                </motion.div>

                {/* Service Cards */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                  {cat.services.map((svc, index) => {
                    const lowestPrice = getLowestPrice(svc)
                    const hideCardPrice = svc.id === 'medical-checkup-asas' // legacy check

                    return (
                      <motion.button
                        key={svc.name}
                        id={slugify(svc.name)}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => handleServiceClick(svc)}
                        className="group scroll-mt-28 text-left bg-white rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-neutral-250 hover:border-primary-200 transition-all duration-500 shadow-sm hover:shadow-2xl hover:shadow-primary-900/5 flex flex-col h-full relative"
                      >
                        <div className="relative h-56 md:h-64 overflow-hidden">
                          <img 
                            src={svc.image} 
                            alt={svc.name} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                            referrerPolicy="no-referrer"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-primary-950/80 via-primary-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                          
                          {svc.isComingSoon && (
                            <div className="absolute top-4 right-4 md:top-6 md:right-6 bg-amber-500 text-white text-[8px] md:text-[10px] font-black px-3 py-1 md:px-4 md:py-1.5 rounded-full shadow-lg">
                              COMING SOON
                            </div>
                          )}

                          <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6">
                            <p className="text-white/60 text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] mb-1">
                              {svc.type === 'multi' ? 'Core Package' : 'Focused Treatment'}
                            </p>
                            <h4 className="font-black text-white text-xl md:text-2xl tracking-tight group-hover:text-[#00A6A6] transition-colors leading-tight">{svc.name}</h4>
                          </div>
                        </div>
                        
                        <div className="p-6 md:p-8 flex flex-col flex-1">
                          <p className="text-neutral-500 text-xs md:text-sm leading-relaxed mb-6 md:mb-8 line-clamp-3 flex-1">{svc.desc}</p>
                          
                          <div className="flex items-center justify-between mt-auto pt-4 md:pt-6 border-t border-neutral-100">
                            <div className="flex flex-col">
                              {lowestPrice && !hideCardPrice ? (
                                <span className="text-[#0FB1B1] font-black text-base md:text-lg">{lowestPrice}</span>
                              ) : null}
                            </div>
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-neutral-50 rounded-xl md:rounded-2xl flex items-center justify-center text-[#0F4C81] shadow-inner group-hover:bg-[#0F4C81] group-hover:text-white transition-all duration-300">
                              <ArrowRight size={18} md:size={20} />
                            </div>
                          </div>
                        </div>
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
      
      <ServiceModal 
        service={selectedService} 
        onClose={() => setSelectedService(null)} 
      />
    </section>
  )
}
