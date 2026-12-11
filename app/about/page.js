'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function AboutUsPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isMuted, setIsMuted] = useState(true)
  const [lightboxImage, setLightboxImage] = useState(null)
  const videoRef = useRef(null)
  
  const heroImages = [
    '/images/muguku/about1.jpg',
    '/images/muguku/about2.jpg',
    '/images/muguku/about3.jpg',
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroImages.length])

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const openLightbox = (imageSrc) => {
    setLightboxImage(imageSrc)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setLightboxImage(null)
    document.body.style.overflow = 'unset'
  }

  return (
    <div className="pb-20">
      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-[var(--gold)] transition-colors z-10"
            aria-label="Close lightbox"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="relative w-full h-full max-w-6xl max-h-[90vh]">
            <Image
              src={lightboxImage}
              alt="Full size view"
              fill
              className="object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
      {/* Hero Carousel with Breadcrumb Overlay */}
      <section className="relative w-full h-[600px] overflow-hidden pt-32">
        {/* Breadcrumb */}
        <div className="absolute top-20 left-0 right-0 z-10 bg-black/30 backdrop-blur-sm py-4 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-2 text-sm text-white/90">
              <Link href="/" className="hover:text-[var(--gold)] transition-colors">Home</Link>
              <span>&gt;</span>
              <span className="font-semibold">About Us</span>
            </div>
          </div>
        </div>

        {/* Image Carousel */}
        <div 
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {heroImages.map((image, index) => (
            <div key={index} className="min-w-full h-full relative flex-shrink-0">
              <Image
                src={image}
                alt={`About Us ${index + 1}`}
                fill
                className="object-cover object-center"
                priority={index === 0}
              />
            </div>
          ))}
        </div>
        
        {/* Overlay Content */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
          <div className="max-w-7xl mx-auto px-6 pb-16 w-full">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">About Muguku Tumaini</h1>
            <p className="text-2xl text-white/95 mb-2">Building Tomorrow's Leaders Through Excellence & Faith</p>
            <p className="text-lg text-white/85">Where Academic Excellence Meets Character Development</p>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === index ? 'bg-white w-8' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Principal's Message with Video */}
      <section className="py-20 px-6 bg-gradient-to-br from-white to-[var(--navy)]/5">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-center mb-12">
            <h2>Message from the Principal</h2>
            <div className="underline mx-auto"></div>
            <p>Building tomorrow's leaders through partnership and excellence</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Video Section */}
            <div>
              <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: '16/9' }}>
                <video
                  ref={videoRef}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                >
                  <source src="/images/muguku/muguku.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                
                {/* Mute Button */}
                <button
                  onClick={toggleMute}
                  className="absolute top-6 right-6 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-3 rounded-full transition-all z-10"
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                >
                  {isMuted ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    </svg>
                  )}
                </button>
              </div>
              
              {/* Video Caption */}
              <p className="text-[var(--navy)] font-semibold text-lg mt-4 text-center">Principal's Welcome</p>
            </div>

            {/* Text Content */}
            <div className="glass-white rounded-3xl p-8 md:p-10 border border-white/50">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--gold)] to-[#c9a532] flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl">👨‍💼</span>
                </div>
                <h3 className="text-2xl font-bold text-[var(--navy)]">A Message to Parents</h3>
              </div>

              <div className="space-y-4 text-[var(--text-gray)] leading-relaxed">
                <p className="text-lg italic text-[var(--navy)] pl-4 border-l-4 border-[var(--gold)]">
                  "As a parent myself, I know how deeply you care about your son's future."
                </p>

                <p>
                  At Muguku Tumaini, we are committed to educating the whole person – mind, body and spirit – and nurturing boys into principled men. We emphasize <strong className="text-[var(--navy)]">integrity, discipline, innovation and service</strong>, urging students to become purpose-driven global citizens.
                </p>

                <p>
                  We see ourselves as partners with you. When you entrust your son to Muguku Tumaini, you join a family committed to excellence and faith. Together, we can help your son reach his full potential and prepare him to make a meaningful difference in the world.
                </p>

                <p className="text-right font-semibold text-[var(--navy)] pt-4">
                  — Principal, Muguku Tumaini Senior School
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Excellence Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-center mb-12">
            <h2>Academic Results & Excellence</h2>
            <div className="underline mx-auto"></div>
            <p>A proven track record of academic achievement</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Academic Images Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div 
                className="relative h-64 rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
                onClick={() => openLightbox('/images/muguku/academic1.jpg')}
              >
                <Image
                  src="/images/muguku/academic1.jpg"
                  alt="Academic Excellence 1"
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
                onClick={() => openLightbox('/images/muguku/academic2.jpg')}
              >
                <Image
                  src="/images/muguku/academic2.jpg"
                  alt="Academic Excellence 2"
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
                onClick={() => openLightbox('/images/muguku/academic3.jpg')}
              >
                <Image
                  src="/images/muguku/academic3.jpg"
                  alt="Academic Excellence 3"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] flex items-center justify-center p-6">
                <div className="text-center text-white">
                  <div className="text-5xl font-bold mb-2">Top</div>
                  <div className="text-3xl mb-2">Performer</div>
                  <div className="text-sm opacity-90">in Kiambu County</div>
                </div>
              </div>
            </div>

            {/* Academic Text */}
            <div className="glass-white rounded-3xl p-8 md:p-10 border border-white/50">
              <h3 className="text-2xl font-bold text-[var(--navy)] mb-6">Why Parents Choose Us</h3>
              
              <div className="space-y-4 text-[var(--text-gray)] leading-relaxed">
                <p>
                  For decades we have been among <strong className="text-[var(--navy)]">Kiambu County's top performers</strong>. Our experienced faculty use data-driven teaching and continuous assessment to ensure boys grasp concepts thoroughly.
                </p>

                <p>
                  Small class sizes and structured mentorship allow teachers to identify and address individual needs promptly. We believe in personalized education—every boy learns differently, and our staff is trained to recognize and adapt to various learning styles.
                </p>

                <p>
                  Whether your son needs extra challenge in mathematics or additional support in languages, we have programs designed to meet him where he is and help him grow.
                </p>

                <div className="pt-4">
                  <h4 className="font-bold text-[var(--navy)] mb-3">Our students excel in:</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {['National Exams', 'Science Olympiads', 'Mathematics', 'Drama Festivals', 'Athletics', 'Robotics'].map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="text-[var(--gold)] font-bold">✓</span>
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Approach Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="glass-white rounded-2xl p-6 border-l-4 border-[var(--gold)] hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-3">📊</div>
              <h4 className="text-lg font-bold text-[var(--navy)] mb-2">Data-Driven Teaching</h4>
              <p className="text-sm text-[var(--text-gray)]">Continuous assessment and personalized learning plans for every student</p>
            </div>

            <div className="glass-white rounded-2xl p-6 border-l-4 border-[var(--gold)] hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-3">👥</div>
              <h4 className="text-lg font-bold text-[var(--navy)] mb-2">Small Class Sizes</h4>
              <p className="text-sm text-[var(--text-gray)]">Maximum 30 students per class with individual attention from teachers</p>
            </div>

            <div className="glass-white rounded-2xl p-6 border-l-4 border-[var(--gold)] hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-3">🎯</div>
              <h4 className="text-lg font-bold text-[var(--navy)] mb-2">Enrichment Programs</h4>
              <p className="text-sm text-[var(--text-gray)]">Advanced classes and competition preparation for gifted students</p>
            </div>

            <div className="glass-white rounded-2xl p-6 border-l-4 border-[var(--gold)] hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-3">💪</div>
              <h4 className="text-lg font-bold text-[var(--navy)] mb-2">Remedial Support</h4>
              <p className="text-sm text-[var(--text-gray)]">Additional tutoring and peer mentoring for struggling students</p>
            </div>
          </div>

          {/* CBC Competencies */}
          <div className="glass-white rounded-3xl p-8 md:p-10 border border-white/50">
            <h3 className="text-2xl font-bold text-[var(--navy)] mb-4 text-center">CBC Core Competencies</h3>
            <p className="text-center text-[var(--text-gray)] mb-8">
              We integrate all seven competencies of the Competency-Based Curriculum into our teaching
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {[
                { icon: '🧠', title: 'Critical Thinking' },
                { icon: '💡', title: 'Creativity' },
                { icon: '💬', title: 'Communication' },
                { icon: '🤝', title: 'Collaboration' },
                { icon: '🌍', title: 'Citizenship' },
                { icon: '💻', title: 'Digital Literacy' },
                { icon: '📚', title: 'Learning to Learn' },
              ].map((item, i) => (
                <div key={i} className="text-center p-4 bg-[var(--navy)]/5 rounded-xl hover:bg-[var(--navy)]/10 transition-colors">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <p className="text-xs font-semibold text-[var(--navy)]">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-[var(--navy)]/5 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-center mb-12">
            <h2>Our Stories</h2>
            <div className="underline mx-auto"></div>
            <p>Stories of transformation, achievement, and growth</p>
          </div>

          {/* Stories Grid with Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Story 1 */}
            <div className="glass-white rounded-2xl overflow-hidden border border-white/50 hover:shadow-2xl transition-all duration-300">
              <div 
                className="relative h-56 cursor-pointer group"
                onClick={() => openLightbox('/images/muguku/alumni.jpg')}
              >
                <Image
                  src="/images/muguku/alumni.jpg"
                  alt="Alumni Excellence"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
                <div className="absolute bottom-4 left-4 text-white pointer-events-none">
                  <div className="text-4xl mb-2">🎓</div>
                  <h3 className="text-xl font-bold">Alumni Excellence</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-[var(--text-gray)] leading-relaxed mb-3">
                  Many of our graduates have gone on to prestigious universities both in Kenya and abroad. They excel in fields ranging from medicine and engineering to business and the arts, carrying the values learned at Muguku Tumaini.
                </p>
                <p className="text-sm text-[var(--text-gray)] italic">
                  Former students regularly return to mentor current boys and share their journeys.
                </p>
              </div>
            </div>

            {/* Story 2 */}
            <div className="glass-white rounded-2xl overflow-hidden border border-white/50 hover:shadow-2xl transition-all duration-300">
              <div 
                className="relative h-56 cursor-pointer group"
                onClick={() => openLightbox('/images/muguku/champion.jpg')}
              >
                <Image
                  src="/images/muguku/champion.jpg"
                  alt="Championship Achievements"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
                <div className="absolute bottom-4 left-4 text-white pointer-events-none">
                  <div className="text-4xl mb-2">🏆</div>
                  <h3 className="text-xl font-bold">Championship Achievements</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-[var(--text-gray)] leading-relaxed mb-3">
                  Our students have won numerous awards in robotics competitions, science fairs, drama festivals, and athletics meets. These victories reflect dedication and comprehensive support.
                </p>
                <p className="text-sm text-[var(--text-gray)] italic">
                  Parents tell us how competitions have transformed their sons, building confidence and teamwork.
                </p>
              </div>
            </div>

            {/* Story 3 */}
            <div className="glass-white rounded-2xl overflow-hidden border border-white/50 hover:shadow-2xl transition-all duration-300">
              <div 
                className="relative h-56 cursor-pointer group"
                onClick={() => openLightbox('/images/muguku/community.jpg')}
              >
                <Image
                  src="/images/muguku/community.jpg"
                  alt="Community Service"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
                <div className="absolute bottom-4 left-4 text-white pointer-events-none">
                  <div className="text-4xl mb-2">🤝</div>
                  <h3 className="text-xl font-bold">Community Service Impact</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-[var(--text-gray)] leading-relaxed mb-3">
                  Through our community service programs, boys learn the importance of giving back. From tutoring younger students to environmental conservation projects.
                </p>
                <p className="text-sm text-[var(--text-gray)] italic">
                  These experiences teach compassion, leadership, and social responsibility.
                </p>
              </div>
            </div>

            {/* Story 4 */}
            <div className="glass-white rounded-2xl overflow-hidden border border-white/50 hover:shadow-2xl transition-all duration-300">
              <div className="relative h-56 bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <div className="text-6xl mb-4">💪</div>
                  <h3 className="text-2xl font-bold mb-2">Personal Transformation</h3>
                  <p className="text-sm opacity-90">Every boy's journey is unique</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-[var(--text-gray)] leading-relaxed mb-3">
                  We've seen shy boys become confident public speakers, struggling students become academic stars, and uncertain teens discover their life's passion.
                </p>
                <p className="text-sm text-[var(--text-gray)] italic">
                  Our mentorship program ensures every student has the support they need.
                </p>
              </div>
            </div>
          </div>

          {/* Parent Testimonials */}
          <div className="glass-white rounded-3xl p-8 md:p-12 border border-white/50">
            <h3 className="text-2xl font-bold text-[var(--navy)] mb-8 text-center">What Parents Say</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border-l-4 border-[var(--gold)] pl-6">
                <p className="text-[var(--text-gray)] italic leading-relaxed mb-3 text-sm">
                  "Choosing Muguku Tumaini was the best decision we made for our son. The transformation we've seen in his character and academic performance has exceeded our expectations."
                </p>
                <p className="text-xs font-semibold text-[var(--navy)]">— Parent, Form 3 Student</p>
              </div>

              <div className="border-l-4 border-[var(--gold)] pl-6">
                <p className="text-[var(--text-gray)] italic leading-relaxed mb-3 text-sm">
                  "The facilities are impressive, but what truly sets Muguku Tumaini apart is the values-based education. Our son has developed academically, spiritually, and emotionally."
                </p>
                <p className="text-xs font-semibold text-[var(--navy)]">— Parent, Form 2 Student</p>
              </div>

              <div className="border-l-4 border-[var(--gold)] pl-6">
                <p className="text-[var(--text-gray)] italic leading-relaxed mb-3 text-sm">
                  "The mentorship program has been invaluable. Our son's mentor has helped him navigate challenges and discover his strengths. We feel like true partners in his education."
                </p>
                <p className="text-xs font-semibold text-[var(--navy)]">— Parent, Form 4 Student</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Culture */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-center mb-12">
            <h2>Our Community Culture</h2>
            <div className="underline mx-auto"></div>
            <p>The values that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-white rounded-3xl p-8 text-center border border-white/50 hover:shadow-2xl transition-all">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--gold)] to-[#c9a532] flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🌟</span>
              </div>
              <h3 className="text-xl font-bold text-[var(--navy)] mb-3">Excellence</h3>
              <p className="text-[var(--text-gray)]">
                We pursue excellence in everything, from academics to character development to co-curricular activities.
              </p>
            </div>

            <div className="glass-white rounded-3xl p-8 text-center border border-white/50 hover:shadow-2xl transition-all">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--gold)] to-[#c9a532] flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">❤️</span>
              </div>
              <h3 className="text-xl font-bold text-[var(--navy)] mb-3">Care</h3>
              <p className="text-[var(--text-gray)]">
                Every boy is known by name and cared for as an individual with unique needs and potential.
              </p>
            </div>

            <div className="glass-white rounded-3xl p-8 text-center border border-white/50 hover:shadow-2xl transition-all">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--gold)] to-[#c9a532] flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🙏</span>
              </div>
              <h3 className="text-xl font-bold text-[var(--navy)] mb-3">Faith</h3>
              <p className="text-[var(--text-gray)]">
                Our Christian values and spiritual formation programs nurture boys in faith alongside academic growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Join Our Community?</h2>
          <p className="text-lg mb-8 opacity-90">
            Experience firsthand the caring environment where your son will thrive and excel
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn btn-primary text-lg px-8 py-4">
              Book a Campus Visit
            </Link>
            <Link href="/admissions/admission-process" className="btn btn-secondary text-lg px-8 py-4">
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}