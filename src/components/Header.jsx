export default function Header() {
  return (
    <header>
      <div className="wrap nav">
        <a href="#top" className="logo brand">
          <span className="logo-word">DIGI<b>DENT</b></span>
          <span className="brand-sub">Design Center</span>
        </a>
        <div className="navlinks">
          <a href="#courses">Services</a>
          <a href="#workflow">Workflow</a>
          <a href="#about">About</a>
          <a href="#contact">Contact Us</a>
          <a href="#contact" className="pill">Request Quote</a>
        </div>
      </div>
    </header>
  )
}
