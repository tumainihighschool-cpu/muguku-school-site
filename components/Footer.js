import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] text-white pt-12 pb-6 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h4 className="text-[var(--gold)] text-xl font-bold mb-4">Muguku Tumaini</h4>
            <p className="text-white/80 leading-relaxed mb-4">
              A tranquil haven where your son&apos;s future is nurtured. Kiambu&apos;s leading boys&apos; boarding school.
            </p>
            <p className="text-white/80 text-sm mb-4">
              <strong>Phone:</strong> +254 715 094 000<br />
              <strong>Alt:</strong> +254 746 493 974<br />
              <strong>Location:</strong> Redhill-Tigoni, Limuru
            </p>
            <div className="flex gap-3">
              <a 
                href="https://www.facebook.com/MugukuTumainiSchool/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[var(--gold)] hover:scale-110 transition-all duration-300"
                aria-label="Facebook"
              >
                <span className="text-white font-bold">f</span>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[var(--gold)] hover:scale-110 transition-all duration-300"
                aria-label="Twitter"
              >
                <span className="text-white font-bold">𝕏</span>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[var(--gold)] hover:scale-110 transition-all duration-300"
                aria-label="Instagram"
              >
                <span className="text-white text-lg">📷</span>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[var(--gold)] hover:scale-110 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <span className="text-white font-bold">in</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[var(--gold)] text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-white/80 hover:text-[var(--gold)] hover:pl-2 transition-all duration-300 inline-block">Home</Link></li>
              <li><Link href="/about" className="text-white/80 hover:text-[var(--gold)] hover:pl-2 transition-all duration-300 inline-block">About Us</Link></li>
              <li><Link href="/gallery" className="text-white/80 hover:text-[var(--gold)] hover:pl-2 transition-all duration-300 inline-block">Gallery</Link></li>
              <li><Link href="/blog" className="text-white/80 hover:text-[var(--gold)] hover:pl-2 transition-all duration-300 inline-block">News & Updates</Link></li>
              <li><Link href="/contact" className="text-white/80 hover:text-[var(--gold)] hover:pl-2 transition-all duration-300 inline-block">Contact Us</Link></li>
            </ul>
          </div>

          {/* For Parents */}
          <div>
            <h4 className="text-[var(--gold)] text-xl font-bold mb-4">For Parents</h4>
            <ul className="space-y-2">
              <li><Link href="/parent-resources" className="text-white/80 hover:text-[var(--gold)] hover:pl-2 transition-all duration-300 inline-block">Parent Resources</Link></li>
              <li><Link href="/parent-resources#admissions" className="text-white/80 hover:text-[var(--gold)] hover:pl-2 transition-all duration-300 inline-block">Admissions</Link></li>
              <li><Link href="/student-life" className="text-white/80 hover:text-[var(--gold)] hover:pl-2 transition-all duration-300 inline-block">Student Life</Link></li>
              <li><Link href="/parent-resources#fees" className="text-white/80 hover:text-[var(--gold)] hover:pl-2 transition-all duration-300 inline-block">Fees & Payment</Link></li>
              <li><Link href="/parent-resources#calendar" className="text-white/80 hover:text-[var(--gold)] hover:pl-2 transition-all duration-300 inline-block">Academic Calendar</Link></li>
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h4 className="text-[var(--gold)] text-xl font-bold mb-4">Academics</h4>
            <ul className="space-y-2">
              <li><Link href="/student-life#stem" className="text-white/80 hover:text-[var(--gold)] hover:pl-2 transition-all duration-300 inline-block">STEM Pathway</Link></li>
              <li><Link href="/student-life#arts" className="text-white/80 hover:text-[var(--gold)] hover:pl-2 transition-all duration-300 inline-block">Arts & Sports Science</Link></li>
              <li><Link href="/student-life#social" className="text-white/80 hover:text-[var(--gold)] hover:pl-2 transition-all duration-300 inline-block">Social Sciences</Link></li>
              <li><Link href="/student-life#leadership" className="text-white/80 hover:text-[var(--gold)] hover:pl-2 transition-all duration-300 inline-block">Leadership</Link></li>
              <li><Link href="/student-life#boarding" className="text-white/80 hover:text-[var(--gold)] hover:pl-2 transition-all duration-300 inline-block">Boarding Life</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 text-center text-white/80">
          <p>&copy; {currentYear} Muguku Tumaini Senior School. All rights reserved.</p>
          <p className="mt-2 text-[var(--gold)]">Nixor Exsupero - We Rise Higher</p>
          <p className="mt-1 text-sm">Nurturing Excellence | Building Character | Inspiring Leaders</p>
        </div>
      </div>
    </footer>
  )
}