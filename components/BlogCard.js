import Link from 'next/link'
import Image from 'next/image'

export default function BlogCard({ slug, icon, date, title, excerpt, image }) {
  return (
    <Link href={`/blog/${slug}`}>
      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full flex flex-col">
        {/* Image or Icon */}
        <div className="relative h-48 bg-gradient-to-br from-[var(--navy)] to-[var(--gold)] flex items-center justify-center overflow-hidden">
          {image ? (
            <img 
              src={image} 
              alt={title}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-6xl">{icon}</span>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <div className="text-[var(--gold)] font-semibold text-sm mb-3">{date}</div>
          <h3 className="text-xl font-bold text-[var(--navy)] mb-3 line-clamp-2">{title}</h3>
          <p className="text-gray-600 mb-4 flex-1 line-clamp-3">{excerpt}</p>
          <div className="flex items-center gap-2 text-[var(--navy)] font-semibold group">
            Read More 
            <svg 
              className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  )
}