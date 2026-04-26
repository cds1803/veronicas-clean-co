const items = [
  { icon: '🛡️', label: 'Insured & bonded' },
  { icon: '🌿', label: 'Eco-friendly' },
  { icon: '📅', label: 'Same-week booking' },
  { icon: '💯', label: 'Satisfaction guaranteed' },
]
export default function TrustStrip() {
  return (
    <div className="trust-strip">
      {items.map(({ icon, label }) => (
        <div key={label} className="trust-item">
          <div className="trust-icon">{icon}</div>
          <div className="trust-label">{label}</div>
        </div>
      ))}
    </div>
  )
}