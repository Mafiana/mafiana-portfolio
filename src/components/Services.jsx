export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <div data-reveal>
          <div className="section-label">What I Do</div>
          <h2 className="section-heading">SERVICES.</h2>
        </div>

        <div className="services-grid" data-reveal>
          <div className="service-item">
            <div className="service-num">01</div>
            <div className="service-name">Websites</div>
            <div className="service-desc">
              Fast, responsive websites built with clean, semantic code that works across
              all devices and browsers.
            </div>
          </div>
          <div className="service-item">
            <div className="service-num">02</div>
            <div className="service-name">Web Apps</div>
            <div className="service-desc">
              Functional web applications with intuitive interfaces, built to solve real
              problems and scale with your needs.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
