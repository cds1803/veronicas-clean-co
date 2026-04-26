const services = [
  { icon: '🧹', title: 'Standard Clean', desc: 'Kitchen, bathrooms, floors, dusting — the weekly reset your family needs to breathe easy.', price: 'From $120' },
  { icon: '✨', title: 'Deep Clean', desc: 'Inside appliances, baseboards, behind furniture — a full head-to-toe refresh of every room.', price: 'From $200' },
  { icon: '📦', title: 'Move In / Out', desc: 'Leave the old place spotless or start fresh in your new home — stress-free, every time.', price: 'From $250' },
]
export default function Services() {
  return (
    <section id="services" className="services">
      <div className="section-eyebrow">— What we offer</div>
      <h2 className="section-title">Services for every home</h2>
      <div className="services-grid">
        {services.map(({ icon, title, desc, price }) => (
          <div key={title} className="svc-card">
            <div className="svc-icon">{icon}</div>
            <h3 className="svc-title">{title}</h3>
            <p className="svc-desc">{desc}</p>
            <span className="svc-price">{price}</span>
          </div>
        ))}
      </div>
    </section>
  )
}