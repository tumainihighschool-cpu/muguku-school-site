'use client'

import { useState } from 'react'
import Link from 'next/link'

const categories = [
  { id: 'all', label: 'All Photos', icon: '🖼️' },
  { id: 'academics', label: 'Academics', icon: '📚' },
  { id: 'sports', label: 'Sports', icon: '⚽' },
  { id: 'arts', label: 'Arts & Culture', icon: '🎨' },
  { id: 'community', label: 'Community', icon: '🤝' },
  { id: 'facilities', label: 'Facilities', icon: '🏫' },
  { id: 'events', label: 'Events', icon: '🎉' },
]

export default function GalleryClient({ images }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightboxImage, setLightboxImage] = useState(null)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const filteredImages = activeCategory === 'all'
    ? images
    : images.filter(img => img.category === activeCategory)

  const openLightbox = (image, index) => {
    setLightboxImage(image)
    setLightboxIndex(index)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setLightboxImage(null)
    document.body.style.overflow = 'unset'
  }

  const nextImage = (e) => {
    e.stopPropagation()
    const nextIndex = (lightboxIndex + 1) % filteredImages.length
    setLightboxIndex(nextIndex)
    setLightboxImage(filteredImages[nextIndex])
  }

  const prevImage = (e) => {
    e.stopPropagation()
    const prevIndex = (lightboxIndex - 1 + filteredImages.length) % filteredImages.length
    setLightboxIndex(prevIndex)
    setLightboxImage(filteredImages[prevIndex])
  }

  return (
    <div className="pt-24 pb-20">
      {/* Breadcrumb */}
      <section className="bg-[var(--navy)]/5 py-4 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-[var(--text-gray)]">
            <Link href="/" className="hover:text-[var(--gold)] transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-[var(--navy)] font-semibold">Gallery</span>
          </div>
        </div>
      </section>

      {/* Hero */}
      <section className="py-16 px-6 bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Gallery</h1>
          <p className="text-xl opacity-90 mb-2">A visual journey through excellence, faith, and community</p>
          <p className="text-lg opacity-80">Discover life at Muguku Tumaini through the moments that matter</p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-6 bg-white sticky top-20 z-20 shadow-md">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button key={category.id} onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 ${
                  activeCategory === category.id ? 'bg-[var(--navy)] text-white shadow-lg scale-105' : 'bg-gray-100 text-[var(--text-gray)] hover:bg-gray-200'
                }`}>
                <span className="text-xl">{category.icon}</span>
                <span>{category.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 px-6 bg-gradient-to-br from-white to-[var(--navy)]/5">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[var(--text-gray)]">
              Showing <span className="font-bold text-[var(--navy)]">{filteredImages.length}</span> {activeCategory === 'all' ? 'photos' : `${activeCategory} photos`}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <div key={image.id || index}
                className="glass-white rounded-2xl overflow-hidden border border-white/50 hover:shadow-2xl transition-all duration-300 group cursor-pointer"
                onClick={() => openLightbox(image, index)}>
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img src={image.src} alt={image.alt || image.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="text-center text-white p-4">
                      <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                      <p className="text-sm font-semibold">Click to view</p>
                    </div>
                  </div>
                  <div className="absolute top-3 left-3 bg-[var(--gold)] text-white px-3 py-1 rounded-full text-xs font-semibold uppercase">
                    {categories.find(c => c.id === image.category)?.icon} {image.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[var(--navy)] mb-2">{image.title}</h3>
                  <p className="text-sm text-[var(--text-gray)] leading-relaxed">{image.description}</p>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📷</div>
              <p className="text-xl text-[var(--text-gray)]">No photos in this category yet</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center" onClick={closeLightbox}>
          <button onClick={closeLightbox} className="absolute top-4 right-4 text-white hover:text-[var(--gold)] transition-colors z-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full p-3" aria-label="Close">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <button onClick={prevImage} className="absolute left-4 text-white hover:text-[var(--gold)] z-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full p-4" aria-label="Previous">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button onClick={nextImage} className="absolute right-4 text-white hover:text-[var(--gold)] z-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full p-4" aria-label="Next">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
          <div className="relative w-full h-full max-w-6xl max-h-[80vh] p-4 flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxImage.src} alt={lightboxImage.alt || lightboxImage.title} className="max-w-full max-h-full object-contain rounded-lg" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-[var(--gold)] px-3 py-1 rounded-full text-xs font-semibold uppercase">
                    {categories.find(c => c.id === lightboxImage.category)?.icon} {lightboxImage.category}
                  </span>
                  <span className="text-sm opacity-75">{lightboxIndex + 1} of {filteredImages.length}</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">{lightboxImage.title}</h3>
                <p className="text-sm opacity-90">{lightboxImage.description}</p>
              </div>
            </div>
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-xs flex items-center gap-4">
            <span>← Prev</span><span>•</span><span>ESC to close</span><span>•</span><span>Next →</span>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--navy)] mb-4">Experience It Yourself</h2>
          <p className="text-lg text-[var(--text-gray)] mb-8">Pictures tell a story, but nothing compares to seeing our campus in person</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn btn-primary text-lg px-8 py-4">Schedule a Campus Tour</Link>
            <Link href="/about" className="btn btn-secondary text-lg px-8 py-4">Learn More About Us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}