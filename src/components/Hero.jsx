
import { ArrowUpRight } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="availability">
        <span className="status-dot"></span>
        Building something interesting
      </div>

      <p className="hero-intro">
        HELLO, I'M HARD1K
      </p>

      <h1>
        Building things
        <br />
        that solve <span>problems.</span>
      </h1>

      <p className="hero-description">
        Software developer exploring systems programming,
        full-stack development and the art of building
        useful software.
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="primary-btn">
          Explore projects <ArrowUpRight size={18} />
        </a>

        <a
          href="https://github.com/YOUR_USERNAME"
          target="_blank"
          rel="noreferrer"
          className="secondary-btn"
        >
          <svg width="18" height="18" aria-hidden="true">
            <use href="/icons.svg#github-icon" />
          </svg>
          GitHub
        </a>
      </div>

      <div className="hero-tech">
        <span>Currently exploring:</span>
        <span>C++</span>
        <span>React</span>
        <span>Node.js</span>
        <span>System Design</span>
      </div>

    </section>
  );
}

export default Hero;
