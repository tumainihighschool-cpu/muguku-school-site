'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/AdminLayout'

// Rich text editor toolbar button
function ToolbarBtn({ onClick, title, active, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`p-1.5 rounded text-sm font-medium transition-colors ${
        active ? 'bg-red-800 text-white' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      {children}
    </button>
  )
}

function RichEditor({ value, onChange }) {
  const editorRef = useRef(null)
  const [activeFormats, setActiveFormats] = useState({})

  const exec = (command, val = null) => {
    editorRef.current?.focus()
    document.execCommand(command, false, val)
    updateActiveFormats()
    syncContent()
  }

  const syncContent = useCallback(() => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML)
    }
  }, [onChange])

  const updateActiveFormats = () => {
    setActiveFormats({
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline'),
      justifyLeft: document.queryCommandState('justifyLeft'),
      justifyCenter: document.queryCommandState('justifyCenter'),
      justifyRight: document.queryCommandState('justifyRight'),
      insertUnorderedList: document.queryCommandState('insertUnorderedList'),
      insertOrderedList: document.queryCommandState('insertOrderedList'),
    })
  }

  const insertLink = () => {
    const url = prompt('Enter URL:')
    if (url) exec('createLink', url)
  }

  const changeFontSize = (size) => exec('fontSize', size)
  const changeColor = (color) => exec('foreColor', color)

  return (
    <div className="border border-gray-300 rounded-xl overflow-hidden focus-within:border-red-800 focus-within:ring-2 focus-within:ring-red-800/10 transition-all">
      {/* Toolbar */}
      <div className="bg-gray-50 border-b border-gray-200 p-2 flex flex-wrap gap-1 items-center">
        {/* Text style */}
        <ToolbarBtn onClick={() => exec('bold')} title="Bold" active={activeFormats.bold}>
          <strong>B</strong>
        </ToolbarBtn>
        <ToolbarBtn onClick={() => exec('italic')} title="Italic" active={activeFormats.italic}>
          <em>I</em>
        </ToolbarBtn>
        <ToolbarBtn onClick={() => exec('underline')} title="Underline" active={activeFormats.underline}>
          <span className="underline">U</span>
        </ToolbarBtn>
        <ToolbarBtn onClick={() => exec('strikeThrough')} title="Strikethrough">
          <span className="line-through">S</span>
        </ToolbarBtn>

        <div className="w-px h-5 bg-gray-300 mx-1" />

        {/* Font size */}
        <select
          onChange={(e) => changeFontSize(e.target.value)}
          defaultValue="3"
          className="text-xs border border-gray-200 rounded px-1 py-1 text-gray-600 focus:outline-none focus:border-red-800"
        >
          <option value="1">Small</option>
          <option value="3">Normal</option>
          <option value="4">Large</option>
          <option value="5">XL</option>
          <option value="6">XXL</option>
        </select>

        {/* Heading */}
        <select
          onChange={(e) => exec('formatBlock', e.target.value)}
          defaultValue="p"
          className="text-xs border border-gray-200 rounded px-1 py-1 text-gray-600 focus:outline-none focus:border-red-800"
        >
          <option value="p">Paragraph</option>
          <option value="h1">Heading 1</option>
          <option value="h2">Heading 2</option>
          <option value="h3">Heading 3</option>
        </select>

        <div className="w-px h-5 bg-gray-300 mx-1" />

        {/* Alignment */}
        <ToolbarBtn onClick={() => exec('justifyLeft')} title="Align Left" active={activeFormats.justifyLeft}>
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2 4h16v2H2V4zm0 4h10v2H2V8zm0 4h16v2H2v-2zm0 4h10v2H2v-2z"/></svg>
        </ToolbarBtn>
        <ToolbarBtn onClick={() => exec('justifyCenter')} title="Center" active={activeFormats.justifyCenter}>
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2 4h16v2H2V4zm3 4h10v2H5V8zm-3 4h16v2H2v-2zm3 4h10v2H5v-2z"/></svg>
        </ToolbarBtn>
        <ToolbarBtn onClick={() => exec('justifyRight')} title="Align Right" active={activeFormats.justifyRight}>
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2 4h16v2H2V4zm6 4h10v2H8V8zm-6 4h16v2H2v-2zm6 4h10v2H8v-2z"/></svg>
        </ToolbarBtn>

        <div className="w-px h-5 bg-gray-300 mx-1" />

        {/* Lists */}
        <ToolbarBtn onClick={() => exec('insertUnorderedList')} title="Bullet List" active={activeFormats.insertUnorderedList}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>
        </ToolbarBtn>
        <ToolbarBtn onClick={() => exec('insertOrderedList')} title="Numbered List" active={activeFormats.insertOrderedList}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5h11M9 12h11M9 19h11M4 5v.01M4 12v.01M4 19v.01"/></svg>
        </ToolbarBtn>

        <div className="w-px h-5 bg-gray-300 mx-1" />

        {/* Link */}
        <ToolbarBtn onClick={insertLink} title="Insert Link">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg>
        </ToolbarBtn>

        {/* Divider */}
        <ToolbarBtn onClick={() => exec('insertHorizontalRule')} title="Divider">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14"/></svg>
        </ToolbarBtn>

        <div className="w-px h-5 bg-gray-300 mx-1" />

        {/* Color */}
        <div className="flex items-center gap-1">
          <span className="text-xs text-gray-500">Color:</span>
          {['#000000', '#8B1A1A', '#1a4d8b', '#15803d', '#b45309'].map(color => (
            <button
              key={color}
              type="button"
              onClick={() => changeColor(color)}
              title={color}
              className="w-5 h-5 rounded-full border-2 border-white shadow-sm hover:scale-110 transition-transform"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        <div className="w-px h-5 bg-gray-300 mx-1" />

        {/* Clear */}
        <ToolbarBtn onClick={() => exec('removeFormat')} title="Clear Formatting">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
        </ToolbarBtn>
      </div>

      {/* Editable area */}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={syncContent}
        onKeyUp={updateActiveFormats}
        onMouseUp={updateActiveFormats}
        className="min-h-[280px] p-4 text-gray-800 focus:outline-none text-sm leading-relaxed"
        style={{ fontFamily: 'Georgia, serif' }}
        data-placeholder="Write your newsletter content here..."
      />

      <style jsx>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #9ca3af;
          pointer-events: none;
        }
      `}</style>
    </div>
  )
}

export default function NewsletterPage() {
  const router = useRouter()
  const [subscribers, setSubscribers] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState([])
  const [showCompose, setShowCompose] = useState(false)
  const [sending, setSending] = useState(false)
  const [newsletter, setNewsletter] = useState({ subject: '', message: '' })
  const [sendResult, setSendResult] = useState('')

  useEffect(() => { fetchSubscribers() }, [])

  const fetchSubscribers = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/admin/newsletter')
      const data = await response.json()
      if (response.ok) setSubscribers(data.data)
      else if (response.status === 401) router.push('/admin')
    } catch (error) {
      console.error('Error fetching subscribers:', error)
    } finally {
      setLoading(false)
    }
  }

  const toggleSelect = (id) => {
    setSelected(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id])
  }

  const toggleSelectAll = () => {
    const activeIds = subscribers.filter(s => s.status === 'active').map(s => s.id)
    setSelected(prev => prev.length === activeIds.length ? [] : activeIds)
  }

  const handleDelete = async (id) => {
    if (!confirm('Remove this subscriber?')) return
    try {
      await fetch(`/api/admin/newsletter?id=${id}`, { method: 'DELETE' })
      fetchSubscribers()
      setSelected(prev => prev.filter(s => s !== id))
    } catch (error) { console.error('Delete error:', error) }
  }

  const handleSend = async () => {
    if (!newsletter.subject || !newsletter.message) return alert('Please fill in subject and message')
    if (!selected.length) return alert('Please select at least one subscriber')

    setSending(true)
    setSendResult('')

    try {
      const response = await fetch('/api/admin/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject: newsletter.subject, message: newsletter.message, recipientIds: selected })
      })
      const data = await response.json()
      setSendResult(response.ok ? `✓ ${data.message}` : `✗ ${data.error}`)
      if (response.ok) {
        setNewsletter({ subject: '', message: '' })
        setSelected([])
        setTimeout(() => { setShowCompose(false); setSendResult('') }, 3000)
      }
    } catch { setSendResult('✗ Failed to send newsletter') }
    finally { setSending(false) }
  }

  const activeIds = subscribers.filter(s => s.status === 'active').map(s => s.id)

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Newsletter</h1>
              <p className="text-gray-500 mt-1">{subscribers.length} total subscribers</p>
            </div>
            <button
              onClick={() => setShowCompose(true)}
              disabled={selected.length === 0}
              className="bg-red-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-900 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              Send to Selected ({selected.length})
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-green-500">
              <p className="text-gray-500 text-sm font-semibold">Active</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{subscribers.filter(s => s.status === 'active').length}</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-gray-400">
              <p className="text-gray-500 text-sm font-semibold">Unsubscribed</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{subscribers.filter(s => s.status === 'unsubscribed').length}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {loading ? (
              <div className="p-12 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-800 mx-auto"></div>
              </div>
            ) : subscribers.length === 0 ? (
              <div className="p-12 text-center text-gray-500">No subscribers yet.</div>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-4 text-left">
                      <input type="checkbox" checked={selected.length === activeIds.length && activeIds.length > 0} onChange={toggleSelectAll} className="w-4 h-4 cursor-pointer" />
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Name</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Email</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Subscribed</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {subscribers.map(sub => (
                    <tr key={sub.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <input type="checkbox" checked={selected.includes(sub.id)} onChange={() => toggleSelect(sub.id)} disabled={sub.status !== 'active'} className="w-4 h-4 cursor-pointer disabled:opacity-30" />
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900">{sub.name || '—'}</td>
                      <td className="px-6 py-4 text-gray-600">{sub.email}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {new Date(sub.subscribed_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${sub.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                          {sub.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button onClick={() => handleDelete(sub.id)} className="text-red-600 hover:text-red-800 font-semibold text-sm">Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* Compose Modal */}
      {showCompose && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl p-8 max-w-3xl w-full my-8">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-2xl font-bold text-gray-900">Compose Newsletter</h3>
              <button onClick={() => { setShowCompose(false); setSendResult('') }} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
            <p className="text-gray-500 mb-6">Sending to <strong>{selected.length}</strong> subscriber{selected.length !== 1 ? 's' : ''}</p>

            {sendResult && (
              <div className={`mb-4 px-4 py-3 rounded-xl text-sm font-medium ${sendResult.startsWith('✓') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {sendResult}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Subject *</label>
                <input
                  type="text"
                  value={newsletter.subject}
                  onChange={(e) => setNewsletter({ ...newsletter, subject: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:border-red-800 focus:ring-2 focus:ring-red-800/10 transition-all"
                  placeholder="Newsletter subject line"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                <RichEditor
                  value={newsletter.message}
                  onChange={(html) => setNewsletter(prev => ({ ...prev, message: html }))}
                />
              </div>

              <div className="flex gap-4 pt-2">
                <button onClick={handleSend} disabled={sending} className="flex-1 bg-red-800 text-white py-3 rounded-lg font-semibold hover:bg-red-900 disabled:opacity-50 flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
                  {sending ? 'Sending...' : 'Send Newsletter'}
                </button>
                <button onClick={() => { setShowCompose(false); setSendResult('') }} className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}