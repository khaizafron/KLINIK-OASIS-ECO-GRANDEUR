import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Briefcase, Award, HeartHandshake, CheckCircle2, PhoneCall } from 'lucide-react'
import { getWaLink } from '../utils/whatsapp'

const doctors = [
  {
    name: 'Dr. Teanmulie A/P Ramasamy',
    qualification: 'Doctor in Charge (GP) | MMC Registered Practitioner',
    specialty: 'Family Medicine, Antenatal & Pregnancy Monitoring, Infant Development Care, Children & Maternal Vaccinations, Preventive Health Screenings',
    experience: 'Dedicated Practice',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop',
    role: 'Doctor in Charge',
    tags: ['Family Medicine', 'Antenatal Screening', 'Child Health', 'Preventive Vaccinations']
  }
]

export default function Doctors() {
  const waContactUrl = getWaLink("Salam sejahtera Dr. Teanmulie A/P Ramasamy, saya ingin menempah slot slot rundingan kesihatan / janji temu rawatan di Klinik Oasis Eco Grandeur.")

  return (
    <section id="doctors" className="py-24 bg-white overflow-hidden border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* HEADER */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 border border-primary-200 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary-500 animate-pulse" />
            <span className="text-primary-800 font-bold text-[10px] tracking-widest uppercase">Clinical Experts</span>
          </div>
          
          <h2 className="section-title">
            Our Professional <span className="text-gradient">Medical Team</span>
          </h2>
          <p className="section-subtitle">
            Led by a registered senior medical practitioner committed to accurate diagnosis, medical integrity, and transparent care.
          </p>
        </div>

        {/* SINGLE FEATURED DOCTOR WITH PREMIUM GRAPHIC LAYOUT */}
        <div className="max-w-4xl mx-auto">
          {doctors.map((doc) => (
            <motion.div
              key={doc.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-slate-50 border border-neutral-200 rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="grid md:grid-cols-12 items-stretch">
                {/* DOCTOR IMAGE SECTION */}
                <div className="md:col-span-5 relative min-h-[350px] md:min-h-full">
                  <img 
                    src={doc.avatar} 
                    alt={doc.name} 
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-950/70 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-slate-50" />
                  
                  {/* Verified badge */}
                  <div className="absolute top-6 left-6 bg-emerald-500 text-white font-extrabold px-3 py-1.5 rounded-xl text-[10px] tracking-widest uppercase flex items-center gap-1 shadow-lg border border-emerald-400">
                    <CheckCircle2 size={12} />
                    <span>MMC Registered</span>
                  </div>
                </div>

                {/* DOCTOR DETAILS SECTION */}
                <div className="md:col-span-7 p-6 md:p-10 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold tracking-widest uppercase text-secondary-500">
                      {doc.role}
                    </span>
                    
                    <h3 className="font-extrabold text-2xl md:text-3xl text-primary-950 mb-4 mt-1 tracking-tight">
                      {doc.name}
                    </h3>

                    <div className="space-y-4">
                      {/* Qualification info */}
                      <div className="flex gap-3">
                        <GraduationCap size={18} className="text-primary-500 shrink-0 mt-1" />
                        <div>
                          <p className="font-bold text-xs uppercase tracking-wider text-neutral-500">Credentials & Qualifications</p>
                          <p className="text-neutral-700 text-sm font-semibold mt-0.5 leading-tight">{doc.qualification}</p>
                        </div>
                      </div>

                      {/* Clinic Specialty info */}
                      <div className="flex gap-3">
                        <Briefcase size={18} className="text-[#00A6A6] shrink-0 mt-1" />
                        <div>
                          <p className="font-bold text-xs uppercase tracking-wider text-neutral-500">Key Screening Specialties</p>
                          <p className="text-neutral-700 text-sm font-semibold mt-0.5 leading-relaxed">{doc.specialty}</p>
                        </div>
                      </div>

                      {/* Cumulative Experience info */}
                      <div className="flex gap-3">
                        <Award size={18} className="text-emerald-500 shrink-0 mt-1" />
                        <div>
                          <p className="font-bold text-xs uppercase tracking-wider text-neutral-500">Dedicated Clinical Experience</p>
                          <p className="text-neutral-700 text-sm font-bold mt-0.5">{doc.experience} in the medical field</p>
                        </div>
                      </div>
                    </div>

                    {/* Tags block */}
                    <div className="flex flex-wrap gap-1.5 mt-6 border-t border-neutral-200/60 pt-4">
                      {doc.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-bold text-primary-900 bg-primary-50 px-3 py-1 rounded-full border border-primary-100">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions direct footer */}
                  <div className="mt-8 pt-4 border-t border-neutral-200/60 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-1">
                      <span className="text-2xl font-black text-[#0B3C5D] font-mono leading-none font-mono">24h</span>
                      <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider leading-none">Medical<br/>Access</span>
                    </div>

                    <a 
                      href={waContactUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 bg-secondary-500 hover:bg-secondary-600 text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-md transition duration-300"
                    >
                      <PhoneCall size={12} />
                      <span>Instant Consultation</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* TRUST ACCENT BLOCK */}
        <div className="mt-16 bg-neutral-50/50 border border-neutral-200 rounded-3xl p-6 md:p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 bg-primary-100 rounded-2xl flex items-center justify-center text-primary-500 shrink-0 mx-auto">
              <HeartHandshake size={24} />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-primary-950">24-Hour Medical Care Integrity</h4>
              <p className="text-neutral-500 text-xs mt-0.5">Providing patient-centric primary care, reliable family medicine, and affordable health screenings 24/7.</p>
            </div>
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] px-3.5 py-1.5 bg-emerald-500 text-white rounded-lg border border-emerald-400 font-mono shadow-sm">
            KKM Registered
          </span>
        </div>

      </div>
    </section>
  )
}
