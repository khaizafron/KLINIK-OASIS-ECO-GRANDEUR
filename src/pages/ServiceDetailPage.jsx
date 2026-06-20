import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { 
  ArrowLeft, 
  CheckCircle2, 
  MessageCircle, 
  Calendar, 
  Info, 
  ShieldCheck, 
  ChevronRight,
  Sparkles,
  Award
} from 'lucide-react'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'
import { categories, getServiceSlug, getLowestPrice } from '../components/Services'
import { getWaLink } from '../utils/whatsapp'

const BOOKING_URL = getWaLink("Hello, I am interested in booking an appointment or medical consultation at Klinik Oasis Eco Grandeur (24 Jam).")

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [service, setService] = useState(null)
  const [category, setCategory] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    
    // Find matching service from the categories list
    let foundService = null
    let foundCategory = null
    
    for (const cat of categories) {
      const svc = cat.services.find((s) => getServiceSlug(s) === slug)
      if (svc) {
        foundService = svc
        foundCategory = cat
        break
      }
    }
    
    if (foundService) {
      setService(foundService)
      setCategory(foundCategory)
      document.title = `${foundService.name} | Klinik Oasis Eco Grandeur (24 Jam)`
    } else {
      // Return to homepage if invalid slug
      navigate('/')
    }
  }, [slug, navigate])

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-neutral-400 font-bold uppercase tracking-widest text-xs">Loading service...</p>
      </div>
    )
  }

  const lowestPrice = getLowestPrice(service)

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Banner Area */}
      <div className="relative pt-28 pb-14 bg-gradient-to-r from-primary-950 via-primary-900 to-[#104870] border-b border-primary-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary-500/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-xs font-bold text-secondary-400 hover:text-white transition-colors uppercase tracking-widest mb-6"
          >
            <ArrowLeft size={14} />
            Back to Home
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-block px-3 py-1 bg-gradient-to-r from-white/10 to-white/20 text-white text-[9px] font-black rounded-full uppercase tracking-widest mb-3 border border-white/10">
                {category?.label || 'Our Service'}
              </span>
              <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight leading-tight text-white uppercase">
                {service.name}
              </h1>
            </div>
            {lowestPrice && (
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3 md:text-right shrink-0">
                <p className="text-secondary-300 text-[9px] font-bold uppercase tracking-wider mb-1">Price Starts From</p>
                <p className="text-2xl font-black text-white">{lowestPrice}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-14">
          
          {/* Left / Central: Detailed Content */}
          <div className="lg:col-span-2 space-y-12 md:space-y-16">
            
            {/* Visual Header Image */}
            <div className="relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden aspect-[16/9] shadow-md border border-neutral-200">
              <img 
                src={service.image} 
                alt={service.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>

            {/* Description */}
            <section className="bg-white p-8 md:p-10 rounded-[2rem] border border-neutral-150 shadow-sm space-y-4">
              <h2 className="text-lg md:text-xl font-black text-primary-950 uppercase tracking-wider flex items-center gap-2">
                <Info size={18} className="text-[#00A6A6]" />
                Primary Medical Overview
              </h2>
              <div className="h-1 w-12 bg-[#00A6A6] rounded-full" />
              <p className="text-neutral-600 text-sm md:text-base leading-relaxed pt-2">
                {service.desc}
              </p>
              {service.for && (
                <div className="mt-4 pt-4 border-t border-neutral-100 flex items-center gap-2">
                  <span className="text-[10px] md:text-xs font-black text-primary-500 bg-primary-50 px-2.5 py-1 rounded-md uppercase border border-primary-100/50">Suitable For:</span>
                  <span className="text-xs md:text-sm font-bold text-neutral-600">{service.for}</span>
                </div>
              )}
            </section>

            {/* Benefits & Steps (for Single type services) */}
            {service.type === 'single' && (
              <div className="grid md:grid-cols-2 gap-8">
                <section className="bg-white p-8 rounded-[2rem] border border-neutral-150 shadow-sm space-y-4">
                  <h3 className="text-sm font-black text-[#0F4C81] uppercase tracking-wider">Benefits & Safety</h3>
                  <ul className="space-y-3 pt-2">
                    {service.benefits.map((b) => (
                      <li key={b} className="flex gap-3 text-neutral-600 text-sm font-medium">
                        <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="bg-white p-8 rounded-[2rem] border border-neutral-150 shadow-sm space-y-4">
                  <h3 className="text-sm font-black text-[#0F4C81] uppercase tracking-wider">Process & Care Flow</h3>
                  <div className="space-y-4 pt-2">
                    {service.steps?.map((step, i) => (
                      <div key={step} className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-neutral-50 text-[#00A6A6] rounded-xl flex items-center justify-center text-xs font-black border border-neutral-200">
                          {i + 1}
                        </div>
                        <p className="text-neutral-600 text-xs md:text-sm font-bold">{step}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* Service Options / Package List */}
            {service.options && service.type !== 'grouped' && (
              <section className="space-y-6">
                <h3 className="text-lg md:text-xl font-black text-primary-950 uppercase tracking-widest pl-2 flex items-center gap-2">
                  <div className="w-1.5 h-5 bg-gradient-to-r from-[#0F4C81] to-[#00A6A6] rounded-full" />
                  Available Consultations & Packages
                </h3>
                <div className="grid gap-4">
                  {service.options.map((opt) => (
                    <div 
                      key={opt.name}
                      className="group p-6 md:p-8 bg-white rounded-[1.5rem] md:rounded-[2rem] border border-neutral-150 hover:border-[#00A6A6] hover:shadow-xl transition-all duration-300"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex-1 space-y-2">
                          <h4 className="font-extrabold text-primary-950 text-base md:text-lg group-hover:text-primary-500 transition-colors">{opt.name}</h4>
                          <p className="text-neutral-500 text-xs md:text-sm leading-relaxed">{opt.desc}</p>
                          {opt.suitable && (
                            <div className="flex items-center gap-2 pt-1">
                              <span className="text-[8px] md:text-[9px] font-black text-primary-600 bg-primary-50 px-2 py-0.5 rounded uppercase tracking-wider border border-primary-100">For:</span>
                              <span className="text-[10px] font-semibold text-neutral-500">{opt.suitable}</span>
                            </div>
                          )}
                        </div>
                        <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between gap-4 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-neutral-100">
                          {opt.price && (
                            <div className="text-left md:text-right">
                              <span className="text-xl md:text-2xl font-black text-secondary-600">{opt.price}</span>
                            </div>
                          )}
                          <div className="flex gap-2 w-full sm:w-auto">
                            <a 
                              href={opt.bookingLink || BOOKING_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 sm:flex-none px-4 py-2.5 bg-[#0F4C81] text-white text-[10px] font-black rounded-xl hover:bg-[#00A6A6] transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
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

            {/* Grouped Service Options (e.g. customized multi-group lists) */}
            {service.type === 'grouped' && service.groups && (
              <div className="space-y-12">
                {service.groups.map((group) => (
                  <section key={group.title} className="space-y-6">
                    <h3 className="text-lg md:text-xl font-black text-primary-950 uppercase tracking-widest pl-2 flex items-center gap-2">
                      <div className="w-1.5 h-5 bg-gradient-to-r from-[#0F4C81] to-[#00A6A6] rounded-full" />
                      {group.title}
                    </h3>
                    <div className="grid gap-4">
                      {group.items.map((opt) => (
                        <div 
                          key={opt.name}
                          className="group p-6 md:p-8 bg-white rounded-[1.5rem] md:rounded-[2rem] border border-neutral-150 hover:border-[#00a6a6] hover:shadow-xl transition-all duration-305"
                        >
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="flex-1 space-y-2">
                              <h4 className="font-extrabold text-primary-950 text-base md:text-lg group-hover:text-primary-500 transition-colors">{opt.name}</h4>
                              <p className="text-neutral-500 text-xs md:text-sm leading-relaxed">{opt.desc}</p>
                              {opt.suitable && (
                                <div className="flex items-center gap-2 pt-1">
                                  <span className="text-[8px] md:text-[9px] font-black text-primary-600 bg-primary-50 px-2 py-0.5 rounded uppercase tracking-wider border border-primary-100">For:</span>
                                  <span className="text-[10px] font-semibold text-neutral-500">{opt.suitable}</span>
                                </div>
                              )}
                            </div>
                            <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between gap-4 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-neutral-100">
                              {opt.price && (
                                <div className="text-left md:text-right">
                                  <span className="text-xl md:text-2xl font-black text-secondary-600">{opt.price}</span>
                                </div>
                              )}
                              <a 
                                href={opt.bookingLink || BOOKING_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto px-5 py-2.5 bg-[#0F4C81] text-white text-[10px] font-black rounded-xl hover:bg-[#00A6A6] transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
                              >
                                BOOK NOW
                                <ChevronRight size={14} />
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}

            {/* Navigation back */}
            <div className="pt-6">
              <Link 
                to="/" 
                className="inline-flex items-center gap-2 px-6 py-3 border border-neutral-200 hover:border-primary-300 hover:bg-white text-primary-800 rounded-2xl transition duration-300 font-bold uppercase tracking-widest text-xs"
              >
                <ArrowLeft size={14} />
                Return to Clinic Home
              </Link>
            </div>

          </div>

          {/* Right Column: Sticky Action Booking Widget */}
          <div className="space-y-8 lg:sticky lg:top-24 h-fit">
            
            {/* Quick Action Booking Card */}
            <div className="bg-white rounded-[2rem] border border-neutral-150 p-6 md:p-8 shadow-sm space-y-6">
              <div>
                <h3 className="text-primary-950 font-black text-lg uppercase tracking-wide">Direct Consultation</h3>
                <p className="text-neutral-400 text-[10px] font-bold uppercase tracking-wider mt-1">Book an appointment online</p>
                <div className="h-0.5 w-10 bg-[#00A6A6] mt-3" />
              </div>
              
              <div className="space-y-3">
                <a 
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#0F4C81] hover:bg-neutral-850 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 transition-colors text-xs tracking-widest uppercase shadow-md hover:shadow-lg"
                >
                  <Calendar size={16} />
                  SECURE APPOINTMENT
                </a>
                
                <a 
                  href={getWaLink(
                    `Hello Klinik Oasis Eco Grandeur, I would like to book a consult slot for: ${service.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 transition-colors text-xs tracking-widest uppercase shadow-md hover:shadow-lg"
                >
                  <MessageCircle size={16} />
                  WHATSAPP REGISTRY
                </a>
              </div>

              <div className="pt-6 border-t border-neutral-100 flex items-start gap-3">
                <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0 border border-emerald-150">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="text-neutral-800 font-bold text-xs">Official KKM License</h4>
                  <p className="text-neutral-400 text-[10px] mt-0.5">Operated by certified MMC medical registration officers.</p>
                </div>
              </div>
            </div>

            {/* Doctor Info Panel */}
            <div className="bg-gradient-to-br from-primary-950 to-primary-900 rounded-[2rem] p-6 text-white space-y-5 shadow-xl shadow-primary-950/5 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[#00A6A6]/20 via-transparent to-transparent pointer-events-none" />
              
              <div className="relative z-10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/20 shrink-0">
                  <Award size={22} className="text-secondary-400" />
                </div>
                <div>
                  <p className="text-secondary-400 text-[9px] uppercase tracking-wider font-extrabold">Physician In-Charge</p>
                  <h4 className="text-base font-black tracking-tight mt-0.5">Dr. Tan Wei Huang</h4>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-semibold relative z-10">
                Dr. Tan has extensive records in emergency patient treatments, family health screenings, and OHD occupational healthcare routines.
              </p>
            </div>

          </div>

        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
