export default function Hero() {
  return (
    <section className="hero container">
      <div className="hero-text" data-reveal="left">
        <h1>
          <span className="name-line">STANLEY</span>
          <br />
          <span className="outline">MAFIANA</span>
        </h1>
        <p className="hero-sub">
          Building creative, functional websites and reliable digital solutions.
          Specialized in responsive design and clean, modern code.
        </p>
        <div className="hero-buttons">
          <a href="#contact" className="btn btn-primary">
            Hire Me
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
          <a href="/Mafiana_Stanley_CV.pdf" className="btn btn-outline" download>
            Download CV
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </a>
        </div>
      </div>

      <div className="hero-visual" data-reveal="right">
        <div className="hero-card">
          <div className="hero-card-dot" />
          <div className="hero-card-illustration">
            <img
              src="/img/undraw_programming.svg"
              alt="Developer illustration"
              width="800"
              height="573"
            />
          </div>
          <div className="hero-card-tag">Freelancer · Developer</div>
          <div className="hero-card-title">CRAFT<br />MATTERS.</div>
          <div className="hero-card-desc">
            Every pixel, every line of code — built with intention and precision.
          </div>
        </div>
      </div>
    </section>
  )
}
