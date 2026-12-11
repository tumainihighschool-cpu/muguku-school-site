export default function StatsBar() {
  const stats = [
    { number: '3', label: 'Specialist Pathways' },
    { number: '100%', label: 'Boarding Facility' },
    { number: '20+', label: 'Years Excellence' },
    { number: 'Top 10', label: 'In Kiambu County' },
  ]

  return (
    <div className="bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] text-white py-12 px-6 relative z-20 -mt-12">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="text-center p-6 glass rounded-2xl border border-white/20 transition-all duration-300 hover:bg-white/15 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="text-4xl md:text-5xl font-bold text-[var(--gold)] mb-2">
              {stat.number}
            </div>
            <div className="text-sm opacity-90">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}