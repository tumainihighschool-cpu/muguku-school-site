'use client'

import { useState } from 'react'

export default function NewsletterForm() {
  const [formData, setFormData] = useState({ name: '', email: '' })
  const [status, setStatus] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setStatus('success')
        setFormData({ name: '', email: '' })
      } else {
        const data = await response.json()
        setStatus(data.error === 'Already subscribed' ? 'exists' : 'error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-md">
      <div className="flex items-center gap-3 mb-1">
        <div className="w-9 h-9 bg-red-800 rounded-lg flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-900">Stay Updated</h3>
      </div>
      <p className="text-gray-500 text-sm mb-5">Get the latest news and updates from Muguku Tumaini School.</p>

      {status === 'success' && (
        <div className="mb-4 bg-green-50 border border-green-300 text-green-700 px-4 py-3 rounded-xl text-sm font-medium">
          ✓ You're subscribed! Welcome to our community.
        </div>
      )}
      {status === 'exists' && (
        <div className="mb-4 bg-yellow-50 border border-yellow-300 text-yellow-700 px-4 py-3 rounded-xl text-sm font-medium">
          ℹ️ This email is already subscribed.
        </div>
      )}
      {status === 'error' && (
        <div className="mb-4 bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-xl text-sm font-medium">
          ✗ Something went wrong. Please try again.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
          <input
            type="text"
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-red-800 focus:ring-2 focus:ring-red-800/10 transition-colors text-sm bg-white"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address *</label>
          <input
            type="email"
            required
            placeholder="your@email.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-red-800 focus:ring-2 focus:ring-red-800/10 transition-colors text-sm bg-white"
          />
        </div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full bg-red-800 hover:bg-red-900 text-white font-semibold py-2.5 rounded-xl transition-colors disabled:opacity-50 text-sm mt-1"
        >
          {status === 'sending' ? 'Subscribing...' : 'Subscribe to Newsletter'}
        </button>
      </form>
    </div>
  )
}