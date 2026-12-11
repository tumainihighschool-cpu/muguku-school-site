'use client'

import { useState } from 'react'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    pathway: '',
    grade: '',
    message: ''
  })
  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setStatus('success')
        setFormData({
          name: '',
          email: '',
          phone: '',
          pathway: '',
          grade: '',
          message: ''
        })
      } else {
        setStatus('error')
      }
    } catch (error) {
      setStatus('error')
    }
  }

  return (
    <div className="glass-white rounded-3xl p-8 md:p-10 border border-white/50 shadow-xl">
      <h3 className="text-2xl font-bold text-[var(--primary)] mb-6 text-center">Enquiry Form</h3>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-[var(--primary)] font-semibold mb-2">
            Parent/Guardian Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-[var(--primary)]/10 rounded-xl focus:outline-none focus:border-[var(--blue)] focus:ring-4 focus:ring-[var(--blue)]/10 transition-all"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-[var(--primary)] font-semibold mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-[var(--primary)]/10 rounded-xl focus:outline-none focus:border-[var(--blue)] focus:ring-4 focus:ring-[var(--blue)]/10 transition-all"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-[var(--primary)] font-semibold mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-[var(--primary)]/10 rounded-xl focus:outline-none focus:border-[var(--blue)] focus:ring-4 focus:ring-[var(--blue)]/10 transition-all"
          />
        </div>

        <div>
          <label htmlFor="pathway" className="block text-[var(--primary)] font-semibold mb-2">
            Interested Pathway
          </label>
          <select
            id="pathway"
            name="pathway"
            value={formData.pathway}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-[var(--primary)]/10 rounded-xl focus:outline-none focus:border-[var(--blue)] focus:ring-4 focus:ring-[var(--blue)]/10 transition-all"
          >
            <option value="">Select a pathway</option>
            <option value="stem">STEM Pathway</option>
            <option value="arts">Arts & Sports Science</option>
            <option value="social">Social Sciences</option>
            <option value="undecided">Not sure yet</option>
          </select>
        </div>

        <div>
          <label htmlFor="grade" className="block text-[var(--primary)] font-semibold mb-2">
            Grade Level
          </label>
          <select
            id="grade"
            name="grade"
            value={formData.grade}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-[var(--primary)]/10 rounded-xl focus:outline-none focus:border-[var(--blue)] focus:ring-4 focus:ring-[var(--blue)]/10 transition-all"
          >
            <option value="">Select grade</option>
            <option value="grade9">Grade 10</option>
            <option value="grade10">Form 3</option>
            <option value="grade11">Form 4</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="block text-[var(--primary)] font-semibold mb-2">
            Message / Questions
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            placeholder="Tell us about your son and any specific questions you have..."
            className="w-full px-4 py-3 border-2 border-[var(--primary)]/10 rounded-xl focus:outline-none focus:border-[var(--blue)] focus:ring-4 focus:ring-[var(--blue)]/10 transition-all resize-vertical"
          ></textarea>
        </div>

        {status === 'success' && (
          <div className="bg-green-100 border-2 border-green-400 text-green-700 px-4 py-3 rounded-xl font-medium">
            ✓ Thank you! We&apos;ll contact you within 24 hours.
          </div>
        )}

        {status === 'error' && (
          <div className="bg-red-100 border-2 border-red-400 text-red-700 px-4 py-3 rounded-xl font-medium">
            ✗ Something went wrong. Please try again or call us directly.
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full btn btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform"
        >
          {status === 'sending' ? 'Sending...' : 'Submit Enquiry'}
        </button>
      </form>
    </div>
  )
}