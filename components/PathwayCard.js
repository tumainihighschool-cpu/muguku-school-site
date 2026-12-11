import Link from 'next/link'
import Image from 'next/image'

export default function PathwayCard({ icon, title, description, features, imageSrc }) {
  return (
    <div className="glass-white rounded-3xl overflow-hidden transition-all duration-400 hover:-translate-y-4 hover:shadow-2xl hover:bg-white/90 hover:border-[var(--blue)]/30 border border-white/50">
      {/* Image Section - Full Width at Top */}
      <div className="relative w-full h-56 overflow-hidden">
        <Image
          src={imageSrc || "/images/gallery/muguku.jpg"}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 hover:scale-110"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary)]/60 to-transparent"></div>
      </div>
      
      {/* Content Section */}
      <div className="p-8 text-center">
        <h3 className="text-2xl font-bold text-[var(--primary)] mb-4">{title}</h3>
        
        <p className="text-[var(--text-gray)] mb-6 leading-relaxed">{description}</p>
        
        <ul className="text-left mb-6 space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2 text-[var(--text-gray)]">
              <span className="text-[var(--blue)] font-bold flex-shrink-0 text-lg">✓</span>
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
        
        <Link href="/contact" className="btn btn-primary hover:scale-105 transition-transform">
          Learn More
        </Link>
      </div>
    </div>
  )
}