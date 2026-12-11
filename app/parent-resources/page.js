'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function AdmissionsPage() {
  const [heroIndex, setHeroIndex] = useState(0)
  const [expandedFAQ, setExpandedFAQ] = useState(null)
  const [lightboxImage, setLightboxImage] = useState(null)
  
  const heroImages = [
    '/images/muguku/admissions.png',
    '/images/muguku/academic3.jpg',
    '/images/muguku/admissions3.jpg'
  ]

  // Auto-advance hero carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroImages.length])

  const goToPrevious = () => {
    setHeroIndex((prev) => prev === 0 ? heroImages.length - 1 : prev - 1)
  }
  
  const goToNext = () => {
    setHeroIndex((prev) => (prev + 1) % heroImages.length)
  }

  const steps = [
    {
      number: 1,
      title: 'Explore & Enquire',
      description: 'Browse our programs and reach out with questions about academics, boarding life or your son\'s unique needs.'
    },
    {
      number: 2,
      title: 'Campus Visit',
      description: 'Book a personalized tour to experience our culture, meet teachers and walk through our world-class facilities.'
    },
    {
      number: 3,
      title: 'Application',
      description: 'Submit your application online or in hard copy with required documents and recent academic reports.'
    },
    {
      number: 4,
      title: 'Assessment',
      description: 'Complete entrance assessment and friendly interview to ensure proper pathway placement for your son.'
    },
    {
      number: 5,
      title: 'Orientation',
      description: 'Attend parent-teacher briefing where we explain curriculum, boarding routines and parental involvement.'
    },
    {
      number: 6,
      title: 'Enrollment',
      description: 'Complete onboarding documents and join the Muguku Tumaini family. We look forward to partnering with you!'
    }
  ]

  const faqs = [
    {
      question: 'What curriculum do you follow?',
      answer: 'We follow Kenya\'s Competency‑Based Education (CBE) system and offer three pathways: STEM, Arts & Sports Science, and Social Sciences.'
    },
    {
      question: 'Do you accept day scholars?',
      answer: 'We are primarily a boys\' boarding school. Limited day slots may be offered depending on availability and family circumstances.'
    },
    {
      question: 'How will I monitor my son\'s progress?',
      answer: 'Our digital portal provides real‑time access to quiz scores, project results and teacher comments. We send newsletters, SMS alerts and host quarterly parent–teacher conferences. You will always be informed.'
    },
    {
      question: 'What co‑curricular activities are offered?',
      answer: 'We have a wide range of clubs (debate, robotics, drama, music, journalism, environmental, entrepreneurship) and sports (soccer, rugby, basketball, athletics, swimming). Every student participates in at least one activity.'
    },
    {
      question: 'Is there spiritual guidance?',
      answer: 'Yes. We offer chaplaincy services, daily devotions and ethical instruction that nurture faith and character.'
    },
    {
      question: 'What are the application deadlines?',
      answer: 'Early Decision applications are due by March 31st, and Regular Decision applications by May 31st. Places fill quickly, so we encourage early applications.'
    }
  ]

  const toggleFAQ = (index) => {
    setExpandedFAQ(expandedFAQ === index ? null : index)
  }

  const openLightbox = (imageSrc) => {
    setLightboxImage(imageSrc)
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden'
    }
  }

  const closeLightbox = () => {
    setLightboxImage(null)
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'unset'
    }
  }

  return (
    <div className="pt-24 pb-20">
      {/* Breadcrumb */}
      <section className="bg-[var(--navy)]/5 py-4 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-[var(--text-gray)]">
            <Link href="/" className="hover:text-[var(--gold)] transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-[var(--navy)] font-semibold">Admissions</span>
          </div>
        </div>
      </section>

      {/* Hero Carousel */}
      <section className="relative w-full h-[600px] overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${heroIndex * 100}%)` }}
        >
          {heroImages.map((image, index) => (
            <div key={index} className="min-w-full h-full relative flex-shrink-0">
              <Image
                src={image}
                alt={`Admissions ${index + 1}`}
                fill
                className="object-cover object-center"
                priority={index === 0}
              />
            </div>
          ))}
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
          <div className="max-w-7xl mx-auto px-6 pb-16 w-full">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Admissions</h1>
            <p className="text-2xl text-white/95 mb-2">Join the Muguku Tumaini Family</p>
            <p className="text-lg text-white/85">Your journey to excellence starts here</p>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button 
          onClick={goToPrevious} 
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center transition-all hover:scale-110 z-10"
          aria-label="Previous image"
        >
          <svg className="w-6 h-6 text-[var(--navy)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button 
          onClick={goToNext} 
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center transition-all hover:scale-110 z-10"
          aria-label="Next image"
        >
          <svg className="w-6 h-6 text-[var(--navy)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Carousel Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setHeroIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                heroIndex === index ? 'bg-white w-8' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--navy)] mb-6">
                Welcome to Our Admissions Process
              </h2>
              <p className="text-lg text-[var(--text-gray)] leading-relaxed mb-6">
                As a parent, you deserve clarity and support during the admission journey. At Muguku Tumaini, 
                we've designed our admissions process to be transparent, supportive, and focused on finding 
                the right fit for your son.
              </p>
              <p className="text-[var(--text-gray)] leading-relaxed">
                Below, you'll find everything you need to know about joining our community - from the initial 
                enquiry to enrollment day. We're here to guide you every step of the way.
              </p>
            </div>

            {/* Image */}
            <div 
              className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl cursor-pointer group"
              onClick={() => openLightbox('/images/muguku/admissions2.png')}
            >
              <Image
                src="/images/muguku/admissions2.png"
                alt="Students at Muguku Tumaini"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                <svg className="w-16 h-16 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Six-Step Process */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-center mb-12">
            <h2>Admissions Process</h2>
            <div className="underline mx-auto"></div>
            <p>Your journey to Muguku Tumaini in six simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div
                key={step.number}
                className="bg-white rounded-2xl p-8 text-center border border-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="w-16 h-16 bg-[var(--navy)] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                  {step.number}
                </div>
                <h4 className="text-xl font-bold text-[var(--navy)] mb-3">{step.title}</h4>
                <p className="text-[var(--text-gray)] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Process Explanation */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="section-title text-center mb-12">
            <h2>What to Expect</h2>
            <div className="underline mx-auto"></div>
            <p>A detailed look at each stage of the admissions journey</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Images Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div 
                className="relative h-64 rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
                onClick={() => openLightbox('/images/muguku/about2.jpg')}
              >
                <Image
                  src="/images/muguku/about2.jpg"
                  alt="Campus Tour"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
              <div 
                className="relative h-64 rounded-2xl overflow-hidden shadow-lg mt-8 cursor-pointer group"
                onClick={() => openLightbox('/images/muguku/stem1.jpg')}
              >
                <Image
                  src="/images/muguku/stem1.jpg"
                  alt="Assessment"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
              <div 
                className="relative h-64 rounded-2xl overflow-hidden shadow-lg -mt-8 cursor-pointer group"
                onClick={() => openLightbox('/images/muguku/boarding1.jpg')}
              >
                <Image
                  src="/images/muguku/boarding1.jpg"
                  alt="Orientation"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
              <div 
                className="relative h-64 rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
                onClick={() => openLightbox('/images/muguku/sports2.jpg')}
              >
                <Image
                  src="/images/muguku/sports2.jpg"
                  alt="Student Life"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg flex flex-col justify-center">
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-[var(--navy)] mb-3">Submit the Application</h3>
                  <p className="text-[var(--text-gray)] leading-relaxed">
                    Complete the application form online or in hard copy and attach required documents. Our team will confirm receipt and guide you on next steps.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-[var(--navy)] mb-3">Entrance Assessment & Interview</h3>
                  <p className="text-[var(--text-gray)] leading-relaxed">
                    Scheduled assessments evaluate academic readiness while interviews allow us to get to know your son's personality and interests. We also answer any remaining questions you may have.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-[var(--navy)] mb-3">Offer & Acceptance</h3>
                  <p className="text-[var(--text-gray)] leading-relaxed">
                    If offered a place, you will receive an acceptance packet with the fee structure, payment plan options and term dates. Families often appreciate our transparent fee schedules and flexible payment arrangements.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-[var(--navy)] mb-3">Orientation & Onboarding</h3>
                  <p className="text-[var(--text-gray)] leading-relaxed">
                    Before school starts, we invite parents to an orientation where you meet teachers, tour dormitories and receive a handbook outlining policies. We discuss how to support your son from home and how to use our digital portal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-center mb-12">
            <h2>Application Requirements</h2>
            <div className="underline mx-auto"></div>
            <p>Everything you need to apply</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Required Documents */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[var(--navy)]/10 flex items-center justify-center">
                  <svg className="w-6 h-6 text-[var(--navy)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[var(--navy)]">Required Documents</h3>
              </div>
              <ul className="space-y-3 text-[var(--text-gray)]">
                <li className="flex items-start gap-3">
                  <span className="text-[var(--navy)] font-bold text-lg">✓</span>
                  <span>Completed application form</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--navy)] font-bold text-lg">✓</span>
                  <span>Birth certificate copy</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--navy)] font-bold text-lg">✓</span>
                  <span>Recent academic reports (last 2 years)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--navy)] font-bold text-lg">✓</span>
                  <span>Medical examination form</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--navy)] font-bold text-lg">✓</span>
                  <span>2 passport-size photographs</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--navy)] font-bold text-lg">✓</span>
                  <span>Recommendation letter from current school</span>
                </li>
              </ul>
            </div>

            {/* Entry Points */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[var(--navy)]/10 flex items-center justify-center">
                  <svg className="w-6 h-6 text-[var(--navy)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[var(--navy)]">Entry Points</h3>
              </div>
              <div className="space-y-4 text-[var(--text-gray)]">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-bold text-[var(--navy)] mb-2">Grade 10</h4>
                  <p>Main entry point - applications open in January</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-bold text-[var(--navy)] mb-2">Form 3 & 4</h4>
                  <p>Limited transfer slots based on availability</p>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <p className="font-semibold text-[var(--navy)] mb-2">Application Deadlines:</p>
                  <div className="space-y-1">
                    <p className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-[var(--navy)] rounded-full"></span>
                      Early Decision: March 31st
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-[var(--navy)] rounded-full"></span>
                      Regular Decision: May 31st
                    </p>
                  </div>
                  <p className="mt-3 text-sm italic">Places fill quickly - we encourage early applications</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prospectus & Downloads */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-center mb-12">
            <h2>Prospectus & Fee Structure</h2>
            <div className="underline mx-auto"></div>
            <p>Download complete information about our programs and fees</p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Text and Downloads - Now Full Width */}
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-lg">
              <p className="text-[var(--text-gray)] text-lg leading-relaxed mb-8">
                For a complete overview of our programs, boarding information, co‑curricular offerings and detailed fee structures, 
                please download our prospectus or collect a copy from our admissions office. Reading through the prospectus together 
                with your son can help you discuss expectations and goals.
              </p>

              {/* Download Cards */}
              <div className="space-y-6 mb-8">
                {/* School Prospectus */}
                <a 
                  href="/pdf/prospectus.pdf" 
                  download
                  className="block bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-[var(--navy)] hover:shadow-xl transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-[var(--navy)]/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--navy)]/20 transition-colors">
                      <svg className="w-7 h-7 text-[var(--navy)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-[var(--navy)] mb-2">School Prospectus</h4>
                      <p className="text-sm text-[var(--text-gray)] mb-3">
                        Complete overview of programs, facilities, and school life
                      </p>
                      <span className="text-[var(--navy)] font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                        Download PDF
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </a>

                {/* Fee Structure */}
                <a 
                  href="/pdf/fee.pdf" 
                  download
                  className="block bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-[var(--navy)] hover:shadow-xl transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-[var(--navy)]/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--navy)]/20 transition-colors">
                      <svg className="w-7 h-7 text-[var(--navy)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-[var(--navy)] mb-2">Fee Structure</h4>
                      <p className="text-sm text-[var(--text-gray)] mb-3">
                        Detailed breakdown of tuition, boarding, and other fees
                      </p>
                      <span className="text-[var(--navy)] font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                        Download PDF
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </a>
              </div>

              {/* Additional Info */}
              <div className="p-6 bg-gray-50 rounded-xl">
                <h4 className="font-bold text-[var(--navy)] mb-2">Fees & Financial Support</h4>
                <p className="text-[var(--text-gray)] mb-3">
                  We understand education is an investment in your son's future. Our fees reflect the quality of instruction, 
                  boarding, meals, facilities and co-curricular activities we provide. We believe in transparency and provide 
                  detailed fee structures during the admissions process.
                </p>
                <p className="text-[var(--text-gray)] text-sm">
                  Payment plans and limited bursaries are available for qualifying families. Contact our admissions office for more information.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-center mb-12">
            <h2>Frequently Asked Questions</h2>
            <div className="underline mx-auto"></div>
            <p>Answers to common questions from parents</p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* FAQ Accordion - Now Full Width */}
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-bold text-[var(--navy)] pr-4">{faq.question}</span>
                    <svg
                      className={`w-6 h-6 text-[var(--navy)] flex-shrink-0 transition-transform duration-300 ${
                        expandedFAQ === index ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      expandedFAQ === index ? 'max-h-96' : 'max-h-0'
                    }`}
                  >
                    <div className="px-6 pb-5 text-[var(--text-gray)] leading-relaxed">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Begin Your Journey?</h2>
          <p className="text-lg mb-8 opacity-90">
            Take the first step towards your son's bright future at Muguku Tumaini
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn btn-primary text-lg px-8 py-4 inline-block">
              Submit Enquiry
            </Link>
            <Link href="/contact" className="btn btn-secondary text-lg px-8 py-4 inline-block">
              Book Campus Visit
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-[var(--gold)] transition-colors z-10"
            aria-label="Close lightbox"
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="relative w-full h-full max-w-7xl max-h-[90vh] flex items-center justify-center">
            <Image
              src={lightboxImage}
              alt="Full size view"
              width={1920}
              height={1080}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  )
}