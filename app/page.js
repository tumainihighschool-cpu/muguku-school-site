'use client'

import { useState } from 'react'
import Hero from '@/components/Hero'
import StatsBar from '@/components/StatsBar'
import Link from 'next/link'
import Image from 'next/image'
import NewsletterForm from '@/components/NewsletterForm'

function QuickEnquiryForm() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', visitType: '', pathway: '', grade: '', message: ''
  })
  const [status, setStatus] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, formType: 'quick-enquiry' }),
      })
      if (response.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', phone: '', visitType: '', pathway: '', grade: '', message: '' })
        setTimeout(() => setStatus(''), 5000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus(''), 5000)
      }
    } catch {
      setStatus('error')
      setTimeout(() => setStatus(''), 5000)
    }
  }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  return (
    <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl border border-gray-100">
      <h3 className="text-2xl font-bold text-[var(--navy)] mb-6 text-center">Quick Enquiry</h3>
      {status === 'success' && (
        <div className="mb-6 bg-green-100 border-2 border-green-400 text-green-700 px-4 py-3 rounded-xl font-medium">
          ✓ Thank you! We&apos;ll contact you within 24 hours.
        </div>
      )}
      {status === 'error' && (
        <div className="mb-6 bg-red-100 border-2 border-red-400 text-red-700 px-4 py-3 rounded-xl font-medium">
          ✗ Something went wrong. Please try again or call us directly.
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Parent/Guardian Name *" required className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--navy)] focus:ring-4 focus:ring-[var(--navy)]/10 transition-all" />
        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address *" required className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--navy)] focus:ring-4 focus:ring-[var(--navy)]/10 transition-all" />
        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number *" required className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--navy)] focus:ring-4 focus:ring-[var(--navy)]/10 transition-all" />
        <select name="visitType" value={formData.visitType} onChange={handleChange} required className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--navy)] transition-all">
          <option value="">Visit / Callback *</option>
          <option value="book-visit">Book a Visit</option>
          <option value="callback">Get a Call Back</option>
        </select>
        <select name="pathway" value={formData.pathway} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--navy)] transition-all">
          <option value="">Interested Pathway</option>
          <option value="stem">STEM Pathway</option>
          <option value="arts-sports">Arts & Sports Science</option>
          <option value="social-sciences">Social Sciences</option>
          <option value="undecided">Not Sure Yet</option>
        </select>
        <select name="grade" value={formData.grade} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--navy)] transition-all">
          <option value="">Grade Level</option>
          <option value="grade-9">Grade 10</option>
          <option value="form-3">Form 3</option>
          <option value="form-4">Form 4</option>
        </select>
        <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Your Message (Optional)" rows="3" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--navy)] transition-all resize-vertical"></textarea>
        <button type="submit" disabled={status === 'sending'} className="w-full btn btn-primary text-lg py-4 hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed">
          {status === 'sending' ? 'Sending...' : 'Send Enquiry'}
        </button>
      </form>
    </div>
  )
}

export default function Home() {
  const pathways = [
    {
      icon: '🔬', title: 'STEM Pathway',
      description: 'Science, Technology, Engineering & Mathematics for future innovators and problem-solvers',
      imageSrc: '/images/muguku/stem.jpg',
      features: ['Fully equipped laboratories and maker-spaces', 'Robotics, coding bootcamps, and engineering challenges', 'Science fairs and national competitions', 'Preparation for technical careers and universities']
    },
    {
      icon: '🎨', title: 'Arts & Sports Science',
      description: 'Creative expression and athletic excellence through art, music, drama and sports',
      imageSrc: '/images/muguku/sports.jpg',
      features: ['Professional art studios and music halls', '400-seat auditorium and theatre productions', 'Sports science and professional coaching', 'Mandatory participation in arts or sports']
    },
    {
      icon: '🌍', title: 'Social Sciences',
      description: 'Developing leaders, communicators and entrepreneurs for tomorrow\'s challenges',
      imageSrc: '/images/muguku/social.jpg',
      features: ['Humanities, languages, business studies', 'Debate clubs and Model United Nations', 'Research projects and heritage site visits', 'Preparation for law, journalism, public service']
    }
  ]

  const coreValues = [
    { title: 'God Fearing', description: 'Teach students to develop virtues of loving, caring, humility, tolerance, compassion and patience.', icon: (<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>) },
    { title: 'Integrity', description: 'Instill integrity through the promotion of obedience, honesty, respect, self-control, transparency and accountability among the school community.', icon: (<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>) },
    { title: 'Team Work', description: 'Work as a team and exploit the benefits of group synergy, skills, experience and talents.', icon: (<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>) },
    { title: 'Commitment', description: 'Inculcate hard work by promoting self-drive, dedication and desire to achieve the best possible.', icon: (<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>) },
    { title: 'Discipline', description: 'Guide and instill in all our students and staff a high sense of self- and collective-discipline.', icon: (<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>) },
    { title: 'Justice & Fairness', description: 'We shall embrace the principle of fairness and justice through observance of human rights and respect for individual differences.', icon: (<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>) },
    { title: 'Concern for Environment', description: 'The school teaches students to actively conserve and restore all aspects of our environment.', icon: (<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>) },
  ]

  return (
    <>
      <Hero />
      <StatsBar />

      {/* Our Story Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-center mb-16">
            <h2>Our Story</h2>
            <div className="underline mx-auto"></div>
            <p>A legacy of excellence spanning over five decades</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image src="/images/muguku/why.jpg" alt="Muguku Tumaini School campus" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" loading="lazy" />
            </div>
            <div className="space-y-6">
              <div className="mb-8">
                <h3 className="text-3xl font-bold text-[var(--navy)] mb-4">Founded on Hope</h3>
                <p className="text-[var(--text-gray)] leading-relaxed mb-4">Muguku Tumaini School – Redhill was founded in 1969 as Green Acres School, offering the British curriculum. Set in the lush and serene Redhill area in Limuru, 21km from Nairobi, our school has been a beacon of educational excellence for over five decades.</p>
                <p className="text-[var(--text-gray)] leading-relaxed mb-4">In 2007, Mr. Nelson Muguku, a former teacher and leading poultry farmer, took over the school's ownership and renamed it Muguku Tumaini Schools – Redhill. Founded on very strong religious principles, the school now offers both the 8.4.4 and CBE systems of education.</p>
                <p className="text-[var(--text-gray)] leading-relaxed"><span className="font-bold text-[var(--navy)]">Tumaini</span> is the Swahili word for <span className="font-bold text-[var(--gold)]">HOPE</span>. As our name suggests, we aim to lay a firm foundation for a meaningful future for our students and give them hope in life through quality and affordable education.</p>
              </div>
              <div className="p-6 bg-gradient-to-br from-[var(--gold)]/10 to-[var(--navy)]/5 rounded-2xl border-l-4 border-[var(--gold)]">
                <p className="text-[var(--navy)] font-bold text-lg italic">"To be a centre of academic excellence in Africa"</p>
                <p className="text-[var(--text-gray)] text-sm mt-2">— Founder's Vision</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-center mb-16">
            <h2>Why Muguku Tumaini?</h2>
            <div className="underline mx-auto"></div>
            <p>Excellence in education, character, and leadership development</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { src: '/images/muguku/stem.jpg', alt: 'University Admission at Muguku Tumaini', title: 'University Admission', desc: 'Obtain admission to local and international universities through our rigorous academic programs and specialized pathways.', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /> },
              { src: '/images/muguku/library.jpg', alt: 'Global Competitiveness at Muguku Tumaini', title: 'Global Competitiveness', desc: 'Equip our learners with competitive skills to ensure success in a global society through modern facilities and innovative teaching.', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /> },
              { src: '/images/muguku/social.jpg', alt: 'Leadership Development at Muguku Tumaini', title: 'Leadership Development', desc: 'Create leaders by instilling creativity, innovation, diligence, patriotism and a sense of self-reliance in our students.', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /> },
              { src: '/images/muguku/sports.jpg', alt: 'Moral Foundation at Muguku Tumaini', title: 'Moral Foundation', desc: 'Nurture virtues commensurate to good morals in our society, building character alongside academic excellence.', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /> },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                <div className="relative h-72 w-full">
                  <Image src={item.src} alt={item.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                  <div className="absolute bottom-4 left-6">
                    <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">{item.icon}</svg>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[var(--navy)] mb-3">{item.title}</h3>
                  <p className="text-[var(--text-gray)] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pathways Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-center mb-16">
            <h2>Choose Your Pathway</h2>
            <div className="underline mx-auto"></div>
            <p>Three specialist pathways designed to nurture every boy's unique gifts and prepare them for success</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pathways.map((pathway, index) => (
              <div key={index} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                <div className="relative h-64 w-full">
                  <Image src={pathway.imageSrc} alt={pathway.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4"><div className="text-6xl mb-2">{pathway.icon}</div></div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[var(--navy)] mb-3">{pathway.title}</h3>
                  <p className="text-[var(--text-gray)] leading-relaxed mb-6">{pathway.description}</p>
                  <div className="space-y-3">
                    {pathway.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-[var(--gold)] mt-2 flex-shrink-0"></div>
                        <p className="text-[var(--text-gray)] text-sm leading-relaxed">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-center mb-16">
            <h2>Admission Process</h2>
            <div className="underline mx-auto"></div>
            <p>A straightforward journey designed with parents in mind</p>
          </div>
          <div className="max-w-6xl mx-auto">
            <p className="text-lg text-[var(--text-gray)] leading-relaxed mb-12 text-center max-w-4xl mx-auto">We understand that choosing a senior school is one of the biggest decisions you will make for your son. Our admissions process is transparent, supportive, and designed to find the right fit for your family.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { n: 1, title: 'Explore & Enquire', desc: 'Browse our pathways and contact us with questions about academics, boarding life or your son\'s needs.' },
                { n: 2, title: 'Campus Visit', desc: 'Book a personalized tour to experience our facilities, meet teachers and current students.' },
                { n: 3, title: 'Application', desc: 'Complete the application form with recent reports, recommendations and medical information.' },
                { n: 4, title: 'Assessment', desc: 'Complete entrance assessment and interview to ensure proper pathway placement.' },
                { n: 5, title: 'Orientation', desc: 'Attend parent-teacher briefing about curriculum, boarding routines and parental involvement.' },
                { n: 6, title: 'Enrollment', desc: 'Complete onboarding documents and join the Muguku Tumaini family.' },
              ].map((step) => (
                <div key={step.n} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <div className="flex flex-col items-center text-center">
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-[var(--navy)] flex items-center justify-center mb-4 shadow-lg">
                      <span className="text-2xl font-bold text-white">{step.n}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[var(--navy)] mb-2">{step.title}</h3>
                    <p className="text-[var(--text-gray)] text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 p-6 bg-gradient-to-br from-[var(--gold)]/10 to-[var(--navy)]/5 rounded-2xl border-l-4 border-[var(--gold)]">
              <p className="text-[var(--text-gray)] leading-relaxed text-center">
                <span className="font-bold text-[var(--navy)]">Important:</span> We welcome applications for Senior School Grade 10 and limited transfers into Form 3 and Form 4. Places fill up quickly, so please enquire early.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Showcase */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-center mb-16">
            <h2>World-Class Facilities</h2>
            <div className="underline mx-auto"></div>
            <p>Modern infrastructure designed to support excellence in learning and living</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { src: '/images/muguku/science.jpg', alt: 'Science Laboratories at Muguku Tumaini', title: 'Science Labs', desc: 'State-of-the-art facilities' },
              { src: '/images/muguku/complex.jpg', alt: 'Sports Complex at Muguku Tumaini', title: 'Sports Complex', desc: 'Multiple sports fields' },
              { src: '/images/muguku/boarding.jpg', alt: 'Boarding Houses at Muguku Tumaini', title: 'Boarding Houses', desc: 'Comfortable living spaces' },
              { src: '/images/muguku/library.jpg', alt: 'Library and ICT at Muguku Tumaini', title: 'Library & ICT', desc: 'Digital learning center' },
            ].map((item, i) => (
              <div key={i} className="relative h-64 rounded-2xl overflow-hidden shadow-lg group cursor-pointer">
                <Image src={item.src} alt={item.alt} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end">
                  <div className="p-4 w-full">
                    <h3 className="text-white font-bold text-lg">{item.title}</h3>
                    <p className="text-white/90 text-sm">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/student-life" className="btn btn-primary text-lg px-8 py-4 inline-block">Explore All Facilities</Link>
          </div>
        </div>
      </section>

      {/* Virtual Tour Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="section-title text-center mb-16">
            <h2>Take a Virtual Tour</h2>
            <div className="underline mx-auto"></div>
            <p>Experience our campus from the comfort of your home</p>
          </div>
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative w-full aspect-video overflow-hidden rounded-2xl shadow-xl border-4 border-[var(--navy)]/10">
                <iframe
                  src="https://www.youtube.com/embed/68SAGa-YXdc?si=Y80tBwAj4TxKZsH0&controls=0"
                  title="Muguku Tumaini Virtual Campus Tour"
                  className="absolute top-0 left-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <div className="text-left">
                <h3 className="text-3xl md:text-4xl font-bold text-[var(--navy)] mb-6">See Our Campus Come to Life</h3>
                <p className="text-lg text-[var(--text-gray)] mb-8 leading-relaxed">Explore our world-class facilities, meet our passionate teachers, and discover why Muguku Tumaini is the right choice for your son's education and future.</p>
                <div className="space-y-4 mb-8">
                  {['Tour our modern classrooms and laboratories', 'See our comfortable boarding houses', 'Experience our sports and recreation facilities'].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[var(--navy)]/10 flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-[var(--navy)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      </div>
                      <span className="text-[var(--text-gray)]">{item}</span>
                    </div>
                  ))}
                </div>
                <Link href="/contact" className="btn btn-primary text-lg px-8 py-4 inline-block">Book an In-Person Visit</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 px-6 bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)]">
        <div className="max-w-7xl mx-auto">
          <div className="section-title text-white text-center mb-16">
            <h2 className="!text-white">Our Foundation</h2>
            <div className="underline bg-[var(--gold)] mx-auto"></div>
            <p className="!text-white">The principles that guide everything we do</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {[
              { title: 'Vision', text: 'To become a center for Academic Excellence.', icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></> },
              { title: 'Mission', text: 'To provide quality education that will produce responsible citizens with skills needed to develop a foundation for future success in life and remain relevant in a dynamic society.', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /> },
            ].map((item, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-white transition-all duration-300 hover:-translate-y-2 hover:bg-white/15">
                <div className="w-16 h-16 bg-[var(--gold)] rounded-2xl flex items-center justify-center mb-6 mx-auto">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">{item.icon}</svg>
                </div>
                <h3 className="text-[var(--gold)] text-2xl font-bold mb-4 text-center">{item.title}</h3>
                <p className="leading-relaxed text-center text-lg">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-16">
            <h3 className="text-[var(--gold)] text-3xl font-bold mb-8 text-center">Our Core Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coreValues.map((value, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/15">
                  <div className="w-14 h-14 bg-[var(--gold)] rounded-xl flex items-center justify-center mb-4 text-white">{value.icon}</div>
                  <h4 className="text-[var(--gold)] text-xl font-bold mb-3">{value.title}</h4>
                  <p className="text-sm leading-relaxed opacity-90">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-[var(--navy)]">Have Questions?</span><br />
                <span className="text-[var(--gold)]">We're Here to Help</span>
              </h2>
              <p className="text-xl text-[var(--text-gray)] mb-8 leading-relaxed">Our admissions team is ready to guide you through every step of the process. From choosing the right pathway to understanding boarding life, we're here to answer all your questions.</p>
              <div className="space-y-6">
                {[
                  { label: 'Call Us', value: '+254 715 094 000 / +254 746 493 974', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /> },
                  { label: 'Visit Us', value: 'Redhill-Tigoni, Limuru, Kiambu County', icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></> },
                  { label: 'Office Hours', value: 'Mon-Fri: 8AM-5PM | Sat: 9AM-1PM', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /> },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-[var(--navy)]/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-7 h-7 text-[var(--navy)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">{item.icon}</svg>
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-[var(--navy)] text-lg">{item.label}</p>
                      <p className="text-[var(--text-gray)]">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <QuickEnquiryForm />
          </div>
          <br />
          <NewsletterForm />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-6 bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Join Our Community?</h2>
          <p className="text-xl mb-8 opacity-90">Take the first step towards your son's bright future at Muguku Tumaini</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/parent-resources" className="btn btn-primary text-lg px-8 py-4 inline-block">Start Application</Link>
            <Link href="/contact" className="btn btn-secondary text-lg px-8 py-4 inline-block">Schedule a Visit</Link>
          </div>
        </div>
      </section>
    </>
  )
}