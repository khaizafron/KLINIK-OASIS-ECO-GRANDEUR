import React, { Suspense, lazy, useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatsAppButton from './components/WhatsAppButton'
import DeferredMount from './components/ui/DeferredMount'

import AboutPage from './pages/AboutPage'
import LocationPage from './pages/LocationPage'
import ContactPage from './pages/ContactPage'
import ServiceDetailPage from './pages/ServiceDetailPage'

const About = lazy(() => import('./components/About'))
const Trust = lazy(() => import('./components/Trust'))
const Branches = lazy(() => import('./components/Branches'))
const Footer = lazy(() => import('./components/Footer'))
const Panel = lazy(() => import('./components/Panel'))
const Testimonials = lazy(() => import('./components/Testimonials'))
const Contact = lazy(() => import('./components/Contact'))
const LazyDoctors = lazy(() => import('./components/Doctors'))
const LazyServices = lazy(() => import('./components/Services'))
const LazyPromotions = lazy(() => import('./components/Promotions'))
const PrivacyPolicyPage = lazy(() => import('./components/legal/PrivacyPolicyPage'))
const TermsAndConditionsPage = lazy(() => import('./components/legal/TermsAndConditionsPage'))
const PDPANoticePage = lazy(() => import('./components/legal/PDPANoticePage'))

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function MainPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Navbar kekal */}
      <Navbar />

      <main>

        {/* 🔥 HERO SCROLL ZONE (ISOLATED) */}
        <div className="relative z-0">
          <Hero />
        </div>

        {/* 🔥 SPACER UNTUK STABILKAN SCROLL (IMPORTANT) */}
        <div className="h-screen bg-white" />

        {/* 🔥 CONTENT NORMAL (TAK GANGGU HERO) */}
        <div className="relative z-10 bg-white">
          <DeferredMount minHeight={1400}>
            <Suspense fallback={<div className="py-16 md:py-32 min-h-[1400px]" />}>
              <About />
            </Suspense>
          </DeferredMount>
          <DeferredMount minHeight={1300}>
            <Suspense fallback={<div className="py-28 min-h-[1300px]" />}>
              <Trust />
            </Suspense>
          </DeferredMount>
          <DeferredMount minHeight={900}>
            <Suspense fallback={<div className="py-28 min-h-[900px]" />}>
              <Panel />
            </Suspense>
          </DeferredMount>
          <DeferredMount minHeight={1100}>
            <Suspense fallback={<div className="py-28 min-h-[1100px]" />}>
              <LazyServices />
            </Suspense>
          </DeferredMount>
          <DeferredMount minHeight={1200}>
            <Suspense fallback={<div className="py-32 min-h-[1200px]" />}>
              <LazyDoctors />
            </Suspense>
          </DeferredMount>
          <DeferredMount minHeight={1000}>
            <Suspense fallback={<div className="py-32 min-h-[1000px]" />}>
              <Branches />
            </Suspense>
          </DeferredMount>
          <DeferredMount minHeight={680}>
            <Suspense fallback={<div className="py-32 min-h-[680px]" />}>
              <LazyPromotions />
            </Suspense>
          </DeferredMount>
          <DeferredMount minHeight={520}>
            <Suspense fallback={<div className="py-32 min-h-[520px]" />}>
              <Testimonials />
            </Suspense>
          </DeferredMount>
          <DeferredMount id="contact" minHeight={980}>
            <Suspense fallback={<div className="py-32 min-h-[980px]" />}>
              <Contact sectionId={null} />
            </Suspense>
          </DeferredMount>
        </div>

      </main>

      <DeferredMount minHeight={260}>
        <Suspense fallback={<div className="min-h-[260px]" />}>
          <Footer />
        </Suspense>
      </DeferredMount>
      <WhatsAppButton />

    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen bg-white" />}>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/location" element={<LocationPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/branch/:slug" element={<LocationPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
          <Route path="/pdpa-notice" element={<PDPANoticePage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
