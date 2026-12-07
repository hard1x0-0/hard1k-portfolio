
function Navbar() {
  return (
    <nav className="navbar">
      <a href="#" className="logo">
        hard1k<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="nav-socials">
        <a href="https://github.com/hard1x0-0" aria-label="GitHub">
          <svg width="19" height="19" aria-hidden="true">
            <use href="/icons.svg#github-icon" />
          </svg>
        </a>

        <a href="https://linkedin.com/in/hardik-kumar-6553a33b1" aria-label="LinkedIn">
          <span className="linkedin-mark" aria-hidden="true">in</span>
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
