const stats = [
  { num: '200+', label: 'Homes cleaned' },
  { num: '5★', label: 'Average rating' },
  { num: '3yr', label: 'In business' },
  { num: '100%', label: 'Satisfaction rate' },
]
export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-left">
        <div className="about-eyebrow">— About us</div>
        <h2 className="about-title">Local, trusted,<br />and here to help.</h2>
        <p className="about-body">We&apos;re a small, family-run cleaning service rooted right here in Bergen County. Every home we clean gets our full attention — not a rushed job, but a thorough one. We treat your home like our own.</p>
      </div>
      <div className="about-right">
        <div className="stats-grid">
          {stats.map(({ num, label }) => (
            <div key={label}>
              <div className="stat-num">{num}</div>
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}