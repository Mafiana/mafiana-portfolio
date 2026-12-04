export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div data-reveal>
          <div className="section-label">Who I Am</div>
          <h2 className="section-heading">ABOUT<br />ME.</h2>
        </div>

        <div className="about-grid">
          <div className="about-left" data-reveal="left">
            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-num">3+</div>
                <div className="stat-label">Years of Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">10+</div>
                <div className="stat-label">Projects Completed</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">100%</div>
                <div className="stat-label">Client Satisfaction</div>
              </div>
            </div>
          </div>

          <div className="about-right" data-reveal="right">
            <p>
              I&apos;m <strong>Stanley Mafiana</strong>, a dedicated freelancer who builds creative,
              functional websites and provides reliable digital solutions.
            </p>
            <p>
              I specialize in <strong>responsive web design</strong>, clean coding, and practical
              web applications. With a focus on quality, efficiency, and client satisfaction,
              I deliver complete digital experiences tailored to your needs.
            </p>
            <p>
              Whether it&apos;s a sleek landing page, an interactive web app, or an educational
              platform, I bring the same level of care and precision to every project.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
