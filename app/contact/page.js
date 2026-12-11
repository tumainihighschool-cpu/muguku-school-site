'use client'

import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    visitType: '',
    pathway: '',
    grade: '',
    message: ''
  })
  const [status, setStatus] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          formType: 'contact-page'
        }),
      })

      if (response.ok) {
        setStatus('success')
        setFormData({
          name: '',
          email: '',
          phone: '',
          visitType: '',
          pathway: '',
          grade: '',
          message: ''
        })
        setTimeout(() => setStatus(''), 5000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus(''), 5000)
      }
    } catch (error) {
      setStatus('error')
      setTimeout(() => setStatus(''), 5000)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] text-white py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h1>
          <p className="text-xl opacity-90">We&apos;re here to answer your questions and guide you through the admissions process</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <div className="glass-white rounded-2xl p-8 border-l-4 border-[var(--gold)]">
              <h4 className="text-2xl font-bold text-[var(--navy)] mb-4 flex items-center gap-3">
                <span>📍</span> Location
              </h4>
              <p className="text-[var(--text-gray)] leading-relaxed">
                Dharamshi Raini Road off Limuru Road<br />
                Redhill-Tigoni, Karuri<br />
                Limuru, Kiambu County, Kenya<br />
                <strong>P.O. Box:</strong> 1190-00217, Limuru<br /><br />
                Set in the lush and serene Redhill area, easily accessible from Nairobi with a tranquil learning environment.
              </p>
            </div>

            <div className="glass-white rounded-2xl p-8 border-l-4 border-[var(--gold)]">
              <h4 className="text-2xl font-bold text-[var(--navy)] mb-4 flex items-center gap-3">
                <span>📞</span> Contact Details
              </h4>
              <p className="text-[var(--text-gray)] leading-relaxed">
                <strong>Phone:</strong> +254 715 094 000<br />
                <strong>Alternative:</strong> +254 746 493 974<br />
                <strong>Website:</strong> www.mugukutumainischool.com<br /><br />
                <strong>Office Hours:</strong><br />
                Monday - Friday: 8:00 AM - 5:00 PM<br />
                Saturday: 9:00 AM - 1:00 PM
              </p>
            </div>

            <div className="glass-white rounded-2xl p-8 border-l-4 border-[var(--gold)]">
              <h4 className="text-2xl font-bold text-[var(--navy)] mb-4 flex items-center gap-3">
                <span>🕐</span> Campus Tours
              </h4>
              <p className="text-[var(--text-gray)] leading-relaxed">
                We welcome campus visits by appointment. Book a personalized tour to experience our facilities, meet our staff, and see our boys in action.<br /><br />
                <strong>Booking Required:</strong> Please use the form or call us to schedule
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="glass-white rounded-2xl p-8 border border-white/50">
              <h3 className="text-2xl font-bold text-[var(--navy)] mb-6">Send Us a Message</h3>
              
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

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-[var(--navy)] font-semibold mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--navy)]/20 focus:border-[var(--gold)] focus:outline-none transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-[var(--navy)] font-semibold mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--navy)]/20 focus:border-[var(--gold)] focus:outline-none transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-[var(--navy)] font-semibold mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--navy)]/20 focus:border-[var(--gold)] focus:outline-none transition-colors"
                    placeholder="+254 XXX XXX XXX"
                  />
                </div>

                <div>
                  <label htmlFor="visitType" className="block text-[var(--navy)] font-semibold mb-2">
                    Visit / Callback *
                  </label>
                  <select
                    id="visitType"
                    name="visitType"
                    required
                    value={formData.visitType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--navy)]/20 focus:border-[var(--gold)] focus:outline-none transition-colors appearance-none bg-white"
                  >
                    <option value="">Select an option</option>
                    <option value="book-visit">Book a Visit</option>
                    <option value="callback">Get a Call Back</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="pathway" className="block text-[var(--navy)] font-semibold mb-2">
                    Interested Pathway
                  </label>
                  <select
                    id="pathway"
                    name="pathway"
                    value={formData.pathway}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--navy)]/20 focus:border-[var(--gold)] focus:outline-none transition-colors appearance-none bg-white"
                  >
                    <option value="">Select a pathway</option>
                    <option value="stem">STEM Pathway</option>
                    <option value="arts-sports">Arts & Sports Science</option>
                    <option value="social-sciences">Social Sciences</option>
                    <option value="undecided">Not Sure Yet</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="grade" className="block text-[var(--navy)] font-semibold mb-2">
                    Grade Level
                  </label>
                  <select
                    id="grade"
                    name="grade"
                    value={formData.grade}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--navy)]/20 focus:border-[var(--gold)] focus:outline-none transition-colors appearance-none bg-white"
                  >
                    <option value="">Select grade</option>
                    <option value="grade-9">Grade 10</option>
                    <option value="form-3">Form 3</option>
                    <option value="form-4">Form 4</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-[var(--navy)] font-semibold mb-2">
                    Message / Questions
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--navy)]/20 focus:border-[var(--gold)] focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your son and any specific questions you have..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full btn btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 px-6 bg-[var(--light-gray)]">
        <div className="max-w-7xl mx-auto">
          <div className="glass-white rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-[var(--navy)] mb-4 text-center">Find Us</h3>
            <p className="text-[var(--text-gray)] mb-6 text-center">
              Our campus is located in the serene highlands of Karuri, Limuru - approximately 30km from Nairobi CBD
            </p>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <iframe 
                width="100%" 
                height="450" 
                style={{border: 0}}
                src="https://www.google.com/maps/embed/v1/place?key=AIzaSyB2NIWI3Tv9iDPrlnowr_0ZqZWoAQydKJU&q=Muguku%20Tumaini%20School%2C%20Kianjogu%2C%20Kenya&maptype=roadmap" 
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}