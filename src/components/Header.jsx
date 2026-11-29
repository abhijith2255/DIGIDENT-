export default function Header() {
  return (
    <header>
      <div className="wrap nav">
        <a href="#top" className="logo">
          <img className="logo-img" src="/images/logo.png" alt="" width="49" height="48" />
          <span className="logo-text"><span className="logo-word">DIGI<b>DENT</b></span><small>Digital Dentistry Training</small></span>
        </a>
        <div className="navlinks">
          <a href="#courses">Courses</a>
          <a href="#workflow">Learning Path</a>
          <a href="#about">About</a>
          <a href="#contact">Contact Us</a>
          <a href="#contact" className="pill">Enquire Now</a>
        </div>
        <a href="#contact" className="menu-btn" aria-label="Contact">✉</a>
      </div>
    </header>
  )
}
