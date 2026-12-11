'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function StudentLifePage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [activePathway, setActivePathway] = useState('stem')
  const [pathwayImageIndex, setPathwayImageIndex] = useState(0)
  const [leadershipImageIndex, setLeadershipImageIndex] = useState(0)
  const [facilityImageIndexes, setFacilityImageIndexes] = useState({
    boarding: 0,
    lab: 0,
    sports: 0
  })
  const [lightboxImage, setLightboxImage] = useState(null)

  const heroImages = [
    '/images/muguku/martial.jpg',
    '/images/muguku/community.jpg',
    '/images/muguku/champion.jpg'
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroImages.length])

  // Auto-advance pathway images
  useEffect(() => {
    const timer = setInterval(() => {
      setPathwayImageIndex((prev) => (prev + 1) % pathways[activePathway].images.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [activePathway])

  // Auto-advance leadership images
  useEffect(() => {
    const timer = setInterval(() => {
      setLeadershipImageIndex((prev) => (prev + 1) % 2)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  // Auto-advance facility images
  useEffect(() => {
    const timer = setInterval(() => {
      setFacilityImageIndexes({
        boarding: (facilityImageIndexes.boarding + 1) % 3,
        lab: (facilityImageIndexes.lab + 1) % 2,
        sports: (facilityImageIndexes.sports + 1) % 2
      })
    }, 4000)
    return () => clearInterval(timer)
  }, [facilityImageIndexes])

  // Reset image index when pathway changes
  useEffect(() => {
    setPathwayImageIndex(0)
  }, [activePathway])

  const openLightbox = (imageSrc) => {
    setLightboxImage(imageSrc)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setLightboxImage(null)
    document.body.style.overflow = 'unset'
  }

  const pathways = {
    stem: {
      title: 'STEM Pathway',
      subtitle: 'Science, Technology, Engineering & Mathematics',
      icon: '🔬',
      images: ['/images/muguku/stem.jpg', '/images/muguku/stem1.jpg'],
      description: 'Parents of STEM students can expect a balanced mix of theory and practical learning. Boys choose three science or technology subjects and engage in experiments, coding bootcamps and engineering challenges.',
      features: [
        'State-of-the-art science laboratories',
        'Coding bootcamps and robotics clubs',
        'Engineering challenges and competitions',
        'Industry field trips and university visits',
        'Dedicated STEM mentors and advisors',
        'Science Olympiad preparation'
      ]
    },
    arts: {
      title: 'Arts & Sports Science',
      subtitle: 'Creative Expression & Athletic Excellence',
      icon: '🎨',
      images: ['/images/muguku/football.jpg', '/images/muguku/complex.jpg'],
      description: 'Choosing this pathway means your son will have weekly studio time, music lessons or sports training built into his schedule. Every boy discovers a talent he might not have known he had.',
      features: [
        'Weekly studio time and music lessons',
        'Professional sports training programs',
        'Drama and performing arts classes',
        'Art exhibitions and performances',
        'Athletic competitions and tournaments',
        'Balanced academic instruction'
      ]
    },
    social: {
      title: 'Social Sciences',
      subtitle: 'Leadership, Communication & Entrepreneurship',
      icon: '🌍',
      images: ['/images/muguku/environment.jpg', '/images/muguku/social1.jpg'],
      description: 'Parents looking to cultivate empathy, critical thinking and leadership often select the Social Sciences pathway. Students explore human behaviour, cultures and economies through interactive lessons.',
      features: [
        'Interactive humanities lessons',
        'Debate competitions and MUN',
        'Community service projects',
        'Cultural heritage site visits',
        'Entrepreneurship workshops',
        'Leadership development programs'
      ]
    }
  }

  const nextPathwayImage = () => {
    setPathwayImageIndex((prev) => (prev + 1) % pathways[activePathway].images.length)
  }

  const prevPathwayImage = () => {
    setPathwayImageIndex((prev) => 
      prev === 0 ? pathways[activePathway].images.length - 1 : prev - 1
    )
  }

  return (
    <div className="pt-24 pb-20">
      {/* Breadcrumb */}
      <section className="bg-[var(--navy)]/5 py-4 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-[var(--text-gray)]">
            <Link href="/" className="hover:text-[var(--gold)] transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-[var(--navy)] font-semibold">Student Life</span>
          </div>
        </div>
      </section>

      {/* Hero Carousel */}
      <section className="relative w-full h-[600px] overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {heroImages.map((image, index) => (
            <div key={index} className="min-w-full h-full relative flex-shrink-0">
              <img
                src={image}
                alt={`Student Life ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
          <div className="max-w-7xl mx-auto px-6 pb-16 w-full">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Student Life at Muguku Tumaini</h1>
            <p className="text-2xl text-white/95 mb-2">Discover Your Path to Excellence</p>
            <p className="text-lg text-white/85">Academic pathways, leadership, sports, and vibrant community life</p>
          </div>
        </div>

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

      {/* Academic Pathways Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-center mb-12">
            <h2>Academic Pathways</h2>
            <div className="underline mx-auto"></div>
            <p>Choose the pathway that best fits your son's interests and aspirations</p>
          </div>

          {/* Pathway Selector */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.keys(pathways).map((key) => (
              <button
                key={key}
                onClick={() => setActivePathway(key)}
                className={`px-8 py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center gap-3 ${
                  activePathway === key
                    ? 'bg-[var(--navy)] text-white shadow-xl scale-105'
                    : 'bg-white text-[var(--text-gray)] hover:bg-gray-50 border-2 border-gray-200'
                }`}
              >
                <span className="text-2xl">{pathways[key].icon}</span>
                <span>{pathways[key].title}</span>
              </button>
            ))}
          </div>

          {/* Active Pathway Content */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
            {/* Simple Header */}
            <div className="border-b border-gray-100 p-8 bg-gray-50">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[var(--navy)]/10 flex items-center justify-center">
                  <span className="text-4xl">{pathways[activePathway].icon}</span>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-[var(--navy)]">{pathways[activePathway].title}</h3>
                  <p className="text-lg text-[var(--text-gray)] mt-1">{pathways[activePathway].subtitle}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Image Carousel - Left Side */}
              <div className="relative h-[500px] bg-gray-100">
                <div className="relative w-full h-full overflow-hidden">
                  {pathways[activePathway].images.map((img, idx) => (
                    <div
                      key={idx}
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        idx === pathwayImageIndex ? 'opacity-100' : 'opacity-0'
                      }`}
                      onClick={() => openLightbox(img)}
                    >
                      <img
                        src={img}
                        alt={`${pathways[activePathway].title} ${idx + 1}`}
                        className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors duration-300 flex items-center justify-center cursor-pointer">
                        <svg className="w-12 h-12 text-white opacity-0 hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Carousel Controls */}
                {pathways[activePathway].images.length > 1 && (
                  <>
                    <button
                      onClick={prevPathwayImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center transition-all hover:scale-110 z-10"
                      aria-label="Previous image"
                    >
                      <svg className="w-6 h-6 text-[var(--navy)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={nextPathwayImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center transition-all hover:scale-110 z-10"
                      aria-label="Next image"
                    >
                      <svg className="w-6 h-6 text-[var(--navy)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>

                    {/* Carousel Indicators */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                      {pathways[activePathway].images.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setPathwayImageIndex(idx)}
                          className={`w-2.5 h-2.5 rounded-full transition-all ${
                            idx === pathwayImageIndex ? 'bg-white w-8' : 'bg-white/50'
                          }`}
                          aria-label={`Go to image ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Content - Right Side */}
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <p className="text-[var(--text-gray)] text-lg leading-relaxed mb-8">
                  {pathways[activePathway].description}
                </p>
                
                <h4 className="font-bold text-[var(--navy)] mb-4 text-xl">What You Can Expect:</h4>
                <ul className="space-y-3">
                  {pathways[activePathway].features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-[var(--gold)] font-bold text-xl flex-shrink-0">✓</span>
                      <span className="text-[var(--text-gray)]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Mentorship Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-center mb-12">
            <h2>Leadership & Mentorship</h2>
            <div className="underline mx-auto"></div>
            <p>Every boy has the capacity to lead</p>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Image Carousel - Left Side */}
              <div className="relative h-[500px] bg-gray-100">
                <div className="relative w-full h-full overflow-hidden">
                  {['/images/muguku/alumni.jpg', '/images/muguku/why.jpg'].map((img, idx) => (
                    <div
                      key={idx}
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        idx === (leadershipImageIndex % 2) ? 'opacity-100' : 'opacity-0'
                      }`}
                      onClick={() => openLightbox(img)}
                    >
                      <img
                        src={img}
                        alt={`Leadership ${idx + 1}`}
                        className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors duration-300 flex items-center justify-center cursor-pointer">
                        <svg className="w-12 h-12 text-white opacity-0 hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Carousel Controls */}
                <button
                  onClick={() => setLeadershipImageIndex((prev) => prev - 1)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center transition-all hover:scale-110 z-10"
                  aria-label="Previous image"
                >
                  <svg className="w-6 h-6 text-[var(--navy)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={() => setLeadershipImageIndex((prev) => prev + 1)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center transition-all hover:scale-110 z-10"
                  aria-label="Next image"
                >
                  <svg className="w-6 h-6 text-[var(--navy)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* Carousel Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                  {[0, 1].map((idx) => (
                    <button
                      key={idx}
                      onClick={() => setLeadershipImageIndex(idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${
                        (leadershipImageIndex % 2) === idx ? 'bg-white w-8' : 'bg-white/50'
                      }`}
                      aria-label={`Go to image ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Content - Right Side */}
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <div className="space-y-8">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl bg-[var(--navy)]/10 flex items-center justify-center">
                        <span className="text-2xl">👑</span>
                      </div>
                      <h3 className="text-2xl font-bold text-[var(--navy)]">Leadership Development</h3>
                    </div>
                    <p className="text-[var(--text-gray)] leading-relaxed">
                      We believe every boy has the capacity to lead. Our student council, prefect system and house structures teach responsibility, accountability and empathy. Leadership workshops cover communication, conflict resolution and ethical decision-making.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl bg-[var(--navy)]/10 flex items-center justify-center">
                        <span className="text-2xl">🤝</span>
                      </div>
                      <h3 className="text-2xl font-bold text-[var(--navy)]">Mentorship Program</h3>
                    </div>
                    <p className="text-[var(--text-gray)] leading-relaxed">
                      Each student is paired with a mentor – a teacher or alumnus – who guides him academically and personally. Parents appreciate that their sons have role models beyond the home, reinforcing the values taught at Muguku Tumaini.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sports & Clubs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 border border-gray-100 hover:shadow-2xl transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-[var(--navy)]/10 flex items-center justify-center">
                  <span className="text-3xl">⚽</span>
                </div>
                <h3 className="text-2xl font-bold text-[var(--navy)]">Sports</h3>
              </div>
              <p className="text-[var(--text-gray)] leading-relaxed mb-4">
                Sport is more than competition; it's a way of life at Muguku Tumaini. Regular training keeps boys healthy and disciplined, while matches foster school spirit.
              </p>
              <p className="text-[var(--text-gray)] leading-relaxed">
                We encourage parents to attend games and share in their sons' triumphs. Our coaching staff emphasises safety, sportsmanship and academic balance.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-gray-100 hover:shadow-2xl transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-[var(--navy)]/10 flex items-center justify-center">
                  <span className="text-3xl">🎭</span>
                </div>
                <h3 className="text-2xl font-bold text-[var(--navy)]">Clubs & Activities</h3>
              </div>
              <p className="text-[var(--text-gray)] leading-relaxed mb-4">
                Clubs allow boys to follow their passions and explore new interests. Whether your son joins robotics, drama, journalism or environmental club, he will gain leadership skills and form lifelong friendships.
              </p>
              <p className="text-[var(--text-gray)] leading-relaxed">
                Clubs meet after school and on weekends, providing a constructive outlet for energy and creativity. Parents are invited to exhibitions and performances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-center mb-12">
            <h2>World-Class Facilities</h2>
            <div className="underline mx-auto"></div>
            <p>State-of-the-art infrastructure supporting every aspect of student life</p>
          </div>

          {/* Main Facilities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Boarding Houses */}
            <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all">
              <div className="border-b border-gray-100 p-6 bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[var(--navy)]/10 flex items-center justify-center">
                    <span className="text-3xl">🏠</span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--navy)]">Boarding Houses</h3>
                </div>
              </div>
              
              {/* Image Carousel */}
              <div className="relative h-48 bg-gray-100">
                <div className="relative w-full h-full overflow-hidden">
                  {['/images/muguku/boarding1.jpg', '/images/muguku/boarding.jpg', '/images/muguku/home5.jpg'].map((img, idx) => (
                    <div
                      key={idx}
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        idx === facilityImageIndexes.boarding ? 'opacity-100' : 'opacity-0'
                      }`}
                      onClick={() => openLightbox(img)}
                    >
                      <img
                        src={img}
                        alt={`Boarding ${idx + 1}`}
                        className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  ))}
                </div>

                {/* Carousel Indicators */}
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1.5">
                  {[0, 1, 2].map((idx) => (
                    <button
                      key={idx}
                      onClick={() => setFacilityImageIndexes({...facilityImageIndexes, boarding: idx})}
                      className={`w-2 h-2 rounded-full transition-all ${
                        facilityImageIndexes.boarding === idx ? 'bg-white w-6' : 'bg-white/50'
                      }`}
                      aria-label={`Go to boarding image ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="p-6">
                <p className="text-[var(--text-gray)] leading-relaxed mb-4">
                  Bright, comfortable dormitories with study areas, supervised by caring house parents. Nutritious meals, health services and a secure environment.
                </p>
                <ul className="space-y-2">
                  {['24/7 caring supervision', 'Comfortable dormitories', 'Nutritious daily meals', 'On-campus health services'].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-[var(--text-gray)]">
                      <span className="text-[var(--navy)] font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Laboratories & ICT */}
            <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all">
              <div className="border-b border-gray-100 p-6 bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[var(--navy)]/10 flex items-center justify-center">
                    <span className="text-3xl">🔬</span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--navy)]">Laboratories & ICT</h3>
                </div>
              </div>
              
              {/* Image Carousel */}
              <div className="relative h-48 bg-gray-100">
                <div className="relative w-full h-full overflow-hidden">
                  {['/images/muguku/science.jpg', '/images/muguku/stem1.jpg'].map((img, idx) => (
                    <div
                      key={idx}
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        idx === facilityImageIndexes.lab ? 'opacity-100' : 'opacity-0'
                      }`}
                      onClick={() => openLightbox(img)}
                    >
                      <img
                        src={img}
                        alt={`Laboratory ${idx + 1}`}
                        className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  ))}
                </div>

                {/* Carousel Indicators */}
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1.5">
                  {[0, 1].map((idx) => (
                    <button
                      key={idx}
                      onClick={() => setFacilityImageIndexes({...facilityImageIndexes, lab: idx})}
                      className={`w-2 h-2 rounded-full transition-all ${
                        facilityImageIndexes.lab === idx ? 'bg-white w-6' : 'bg-white/50'
                      }`}
                      aria-label={`Go to lab image ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="p-6">
                <p className="text-[var(--text-gray)] leading-relaxed mb-4">
                  Spacious science laboratories with the latest equipment. Well-equipped computer rooms with high-speed internet for coding and exploration.
                </p>
                <ul className="space-y-2">
                  {['Physics, Chemistry & Biology labs', 'Modern computer workstations', 'High-speed internet', 'Robotics equipment'].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-[var(--text-gray)]">
                      <span className="text-[var(--navy)] font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sports Complex */}
            <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all">
              <div className="border-b border-gray-100 p-6 bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[var(--navy)]/10 flex items-center justify-center">
                    <span className="text-3xl">⚽</span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--navy)]">Sports Complex</h3>
                </div>
              </div>
              
              {/* Image Carousel */}
              <div className="relative h-48 bg-gray-100">
                <div className="relative w-full h-full overflow-hidden">
                  {['/images/muguku/sports1.jpg', '/images/muguku/sports2.jpg'].map((img, idx) => (
                    <div
                      key={idx}
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        idx === facilityImageIndexes.sports ? 'opacity-100' : 'opacity-0'
                      }`}
                      onClick={() => openLightbox(img)}
                    >
                      <img
                        src={img}
                        alt={`Sports ${idx + 1}`}
                        className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  ))}
                </div>

                {/* Carousel Indicators */}
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1.5">
                  {[0, 1].map((idx) => (
                    <button
                      key={idx}
                      onClick={() => setFacilityImageIndexes({...facilityImageIndexes, sports: idx})}
                      className={`w-2 h-2 rounded-full transition-all ${
                        facilityImageIndexes.sports === idx ? 'bg-white w-6' : 'bg-white/50'
                      }`}
                      aria-label={`Go to sports image ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="p-6">
                <p className="text-[var(--text-gray)] leading-relaxed mb-4">
                  Extensive sports fields, courts, gym and athletics track. Professional coaching staff help boys discover and hone their athletic talents.
                </p>
                <ul className="space-y-2">
                  {['Football & rugby fields', 'Basketball courts', 'Athletics track', 'Modern gymnasium'].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-[var(--text-gray)]">
                      <span className="text-[var(--navy)] font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Additional Facilities */}
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-100 shadow-lg">
            <h3 className="text-2xl font-bold text-[var(--navy)] mb-8 text-center">Additional Facilities</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: '📚', title: 'Library', desc: 'Extensive collection' },
                { icon: '🍽️', title: 'Dining Hall', desc: 'Nutritious meals' },
                { icon: '⛪', title: 'Chapel', desc: 'Spiritual center' },
                { icon: '🏥', title: 'Health Center', desc: 'Medical care' },
                { icon: '🎭', title: 'Assembly Hall', desc: 'Events & performances' },
                { icon: '🎨', title: 'Art Studios', desc: 'Creative spaces' },
                { icon: '🎵', title: 'Music Rooms', desc: 'Practice facilities' },
                { icon: '🌳', title: 'Green Spaces', desc: 'Beautiful grounds' }
              ].map((item, idx) => (
                <div key={idx} className="text-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="text-4xl mb-2">{item.icon}</div>
                  <h4 className="text-sm font-bold text-[var(--navy)] mb-1">{item.title}</h4>
                  <p className="text-xs text-[var(--text-gray)]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Safety & Security */}
          <div className="mt-12 bg-white rounded-3xl p-8 md:p-10 border border-gray-100 shadow-lg">
            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-full bg-[var(--navy)]/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔒</span>
              </div>
              <h3 className="text-2xl font-bold text-[var(--navy)]">Safety & Security</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-[var(--navy)] mb-3">Campus Security</h4>
                <ul className="space-y-2 text-[var(--text-gray)] text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--navy)]">•</span>
                    <span>24/7 security personnel on campus</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--navy)]">•</span>
                    <span>Controlled access points</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--navy)]">•</span>
                    <span>CCTV surveillance system</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--navy)]">•</span>
                    <span>Fire safety systems installed</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-[var(--navy)] mb-3">Student Wellbeing</h4>
                <ul className="space-y-2 text-[var(--text-gray)] text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--navy)]">•</span>
                    <span>On-site medical clinic with nurse</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--navy)]">•</span>
                    <span>Counseling services available</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--navy)]">•</span>
                    <span>Regular health and safety drills</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--navy)]">•</span>
                    <span>Parent communication system</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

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
            <img
              src={lightboxImage}
              alt="Full size view"
              className="w-full h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-16 px-6 bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Discover the Right Path for Your Son</h2>
          <p className="text-lg mb-8 opacity-90">
            Schedule a visit to learn more about our pathways and student life programs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn btn-primary text-lg px-8 py-4">
              Book a Campus Visit
            </Link>
            <Link href="/admissions" className="btn btn-secondary text-lg px-8 py-4">
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}