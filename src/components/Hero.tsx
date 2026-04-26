export default function Hero() {
  const reviews = [
    { initials: 'MK', name: 'Maria K.', location: 'Ridgewood, NJ', text: "I have three kids and two dogs. Veronica left my house looking better than the day we moved in. We're weekly customers now." },
    { initials: 'JT', name: 'James T.', location: 'Hackensack, NJ', text: "Reliable, thorough, and so friendly. Booked same-week and they were on time. My kitchen has never been this clean." },
  ]
  return (
    <section className="hero">
      <div className="hero-left">
        <div className="hero-eyebrow">Serving Bergen County, NJ</div>
        <h1>A cleaner home,<br />a <em>calmer</em> you.</h1>
        <p className="hero-sub">Life&apos;s busy enough. We take cleaning off your plate so you can focus on the moments that matter — without the mess.</p>
        <div className="hero-cta-row">
          <a href="#booking" className="btn-primary">Book your clean</a>
          <a href="#services" className="btn-ghost">See services <span className="arrow">→</span></a>
        </div>
      </div>
      <div className="hero-right">
        {reviews.map(({ initials, name, location, text }) => (
          <div key={name} className="review-card">
            <div className="review-stars">★★★★★</div>
            <p className="review-text">&ldquo;{text}&rdquo;</p>
            <div className="reviewer">
              <div className="reviewer-avatar">{initials}</div>
              <div>
                <div className="reviewer-name">{name}</div>
                <div className="reviewer-loc">{location}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}