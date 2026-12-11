'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/student-life', label: 'Student Life' },
    { href: '/parent-resources', label: 'Parent Resources' },
    { href: '/blog', label: 'News' },
    { href: '/contact', label: 'Contact' },
  ]

  const isActive = (href) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-[#7D0B0B]/95 py-3 shadow-xl backdrop-blur-xl' 
          : 'bg-white/10 py-3 backdrop-blur-md shadow-lg'
      }`}
      style={{ 
        backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'blur(12px) saturate(180%)',
        WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'blur(12px) saturate(180%)',
        borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(255, 255, 255, 0.18)'
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <Image
              src="/images/logo.png"
              alt="Muguku Tumaini School Logo"
              width={48}
              height={48}
              className="rounded-full ring-2 ring-white/40 shadow-lg"
              priority
            />
            <span className={`text-2xl font-bold drop-shadow-2xl ${scrolled ? 'text-white' : 'text-[#2d3748]'}`}>
              MUGUKU <span className={scrolled ? 'text-[var(--gold)]' : 'text-[#7d0b0b]'}>TUMAINI</span> SCHOOL
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const itemIsActive = isActive(item.href)

              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`px-5 py-3 rounded-xl font-medium transition-all duration-300 ${
                      itemIsActive
                        ? `${scrolled ? 'bg-white/20 !text-[var(--gold)]' : 'bg-[#7d0b0b]/20 !text-[#7d0b0b]'} shadow-lg`
                        : `${scrolled ? '!text-white hover:bg-white/10 hover:!text-[var(--gold)]' : '!text-[#2d3748] hover:bg-[#7d0b0b]/10 hover:!text-[#7d0b0b]'}`
                    }`}
                    style={{
                      color: scrolled 
                        ? (itemIsActive ? 'var(--gold)' : 'white')
                        : (itemIsActive ? '#7d0b0b' : '#2d3748')
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-3 rounded-xl hover:bg-white/15 transition-all text-3xl ${scrolled ? 'text-white' : 'text-[#2d3748]'}`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-6 pb-6">
            <div
              className="rounded-2xl overflow-hidden border border-white/20 shadow-2xl"
              style={{
                background: 'rgba(125, 11, 11, 0.98)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <ul className="py-4">
                {navItems.map((item) => {
                  const itemIsActive = isActive(item.href)

                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block px-6 py-4 font-medium transition-all ${
                          itemIsActive 
                            ? `${scrolled ? 'text-[var(--gold)]' : 'text-[#7d0b0b]'} bg-white/15` 
                            : 'text-white'
                        } hover:bg-white/10`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}