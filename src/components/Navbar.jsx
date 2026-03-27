import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-inner">
        <a href="#home" className="nav-logo">
          S<span className="nav-logo-dot">.</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Work</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="#contact" className="nav-hire" data-cursor-hover>
          Hire me <span>↗</span>
        </a>
      </div>
    </nav>
  );
}
