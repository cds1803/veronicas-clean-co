export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-logo">Veronica&apos;s <span>Clean Co.</span></div>
      <ul className="nav-links">
        {['Services', 'About', 'Reviews', 'Contact'].map(item => (
          <li key={item}><a href={`#${item.toLowerCase()}`}>{item}</a></li>
        ))}
      </ul>
      <a href="#booking" className="nav-cta">Book a clean</a>
    </nav>
  )
}