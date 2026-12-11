'use client'

import { useState, useEffect } from 'react'
import AdminLayout from '@/components/AdminLayout'

const CATEGORIES = ['academics', 'sports', 'arts', 'community', 'facilities', 'events']
const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET

const emptyForm = { src: '', category: 'academics', title: '', description: '', alt: '', sort_order: 0 }

export default function AdminGallery() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editImage, setEditImage] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [filterCategory, setFilterCategory] = useState('all')
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  useEffect(() => { fetchImages() }, [])

  async function fetchImages() {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/gallery')
      const data = await res.json()
      if (data.success) setImages(data.images)
    } finally {
      setLoading(false)
    }
  }

  async function uploadToCloudinary(file) {
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('upload_preset', UPLOAD_PRESET)
      formData.append('folder', 'muguku-school/gallery')
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: 'POST', body: formData
      })
      const data = await res.json()
      return data.secure_url
    } finally {
      setUploading(false)
    }
  }

  async function handleFileChange(e) {
    const file = e.target.files[0]
    if (!file) return
    const url = await uploadToCloudinary(file)
    if (url) setForm(f => ({ ...f, src: url }))
  }

  function openAdd() {
    setEditImage(null)
    setForm(emptyForm)
    setShowModal(true)
  }

  function openEdit(img) {
    setEditImage(img)
    setForm({ src: img.src, category: img.category, title: img.title, description: img.description || '', alt: img.alt || '', sort_order: img.sort_order || 0 })
    setShowModal(true)
  }

  async function handleSave() {
    if (!form.src || !form.title || !form.category) return alert('Image, title and category are required')
    setSaving(true)
    try {
      const method = editImage ? 'PATCH' : 'POST'
      const body = editImage ? { ...form, id: editImage.id } : form
      const res = await fetch('/api/admin/gallery', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      const data = await res.json()
      if (data.success) { setShowModal(false); fetchImages() }
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    const res = await fetch('/api/admin/gallery', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    const data = await res.json()
    if (data.success) { setDeleteConfirm(null); fetchImages() }
  }

  const filtered = filterCategory === 'all' ? images : images.filter(i => i.category === filterCategory)

  return (
    <AdminLayout>
      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Gallery Management</h1>
            <p className="text-gray-500 text-sm mt-1">{images.length} images total</p>
          </div>
          <button onClick={openAdd} className="flex items-center gap-2 bg-[var(--navy)] text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-[var(--navy-dark)] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Add Image
          </button>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['all', ...CATEGORIES].map(cat => (
            <button key={cat} onClick={() => setFilterCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors capitalize ${filterCategory === cat ? 'bg-[var(--navy)] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map(img => (
              <div key={img.id} className="bg-white rounded-2xl overflow-hidden shadow border border-gray-100">
                <div className="relative h-48 bg-gray-100">
                  <img src={img.src} alt={img.alt || img.title} className="w-full h-full object-cover" />
                  <span className="absolute top-2 left-2 bg-[var(--gold)] text-white text-xs font-bold px-2 py-1 rounded-full capitalize">{img.category}</span>
                </div>
                <div className="p-3">
                  <h3 className="font-bold text-gray-800 text-sm truncate">{img.title}</h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{img.description}</p>
                  <div className="flex gap-2 mt-3">
                    <button onClick={() => openEdit(img)} className="flex-1 text-xs bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-1.5 rounded-lg font-semibold transition-colors">Edit</button>
                    <button onClick={() => setDeleteConfirm(img.id)} className="flex-1 text-xs bg-red-50 text-red-600 hover:bg-red-100 px-3 py-1.5 rounded-lg font-semibold transition-colors">Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filtered.length === 0 && !loading && (
          <div className="text-center py-20 text-gray-400">No images in this category</div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-xl font-bold text-gray-900">{editImage ? 'Edit Image' : 'Add Image'}</h2>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>

              {/* Image Preview & Upload */}
              <div className="mb-4">
                {form.src && (
                  <div className="relative h-48 rounded-xl overflow-hidden mb-3 bg-gray-100">
                    <img src={form.src} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
                <label className={`block w-full text-center py-3 px-4 rounded-xl border-2 border-dashed cursor-pointer transition-colors ${uploading ? 'border-blue-300 bg-blue-50' : 'border-gray-300 hover:border-[var(--navy)] hover:bg-gray-50'}`}>
                  <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" disabled={uploading} />
                  <span className="text-sm font-semibold text-gray-600">
                    {uploading ? '⏳ Uploading...' : form.src ? '🔄 Replace Image' : '📤 Upload Image'}
                  </span>
                </label>
                {form.src && !uploading && (
                  <input type="text" value={form.src} onChange={e => setForm(f => ({ ...f, src: e.target.value }))}
                    className="mt-2 w-full text-xs px-3 py-2 border border-gray-200 rounded-lg text-gray-500" placeholder="Or paste image URL" />
                )}
                {!form.src && (
                  <input type="text" value={form.src} onChange={e => setForm(f => ({ ...f, src: e.target.value }))}
                    className="mt-2 w-full text-xs px-3 py-2 border border-gray-200 rounded-lg text-gray-500" placeholder="Or paste image URL" />
                )}
              </div>

              {/* Category */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Category *</label>
                <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[var(--navy)]">
                  {CATEGORIES.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
                </select>
              </div>

              {/* Title */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Title *</label>
                <input type="text" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[var(--navy)]" placeholder="e.g. Science Laboratory" />
              </div>

              {/* Description */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  rows={3} className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[var(--navy)] resize-none" placeholder="Short description..." />
              </div>

              {/* Alt Text */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Alt Text (SEO)</label>
                <input type="text" value={form.alt} onChange={e => setForm(f => ({ ...f, alt: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[var(--navy)]" placeholder="Describe the image for accessibility" />
              </div>

              {/* Sort Order */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Sort Order</label>
                <input type="number" value={form.sort_order} onChange={e => setForm(f => ({ ...f, sort_order: parseInt(e.target.value) || 0 }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[var(--navy)]" placeholder="0" />
              </div>

              <div className="flex gap-3">
                <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl font-semibold text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
                <button onClick={handleSave} disabled={saving || uploading}
                  className="flex-1 px-4 py-2.5 bg-[var(--navy)] text-white rounded-xl font-semibold hover:bg-[var(--navy-dark)] transition-colors disabled:opacity-50">
                  {saving ? 'Saving...' : editImage ? 'Save Changes' : 'Add Image'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Delete Image?</h3>
            <p className="text-gray-500 text-sm mb-5">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl font-semibold text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700">Delete</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}