export default function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <div data-reveal>
          <div className="section-label">Get In Touch</div>
          <h2 className="section-heading">LET&apos;S<br />TALK.</h2>
        </div>

        <div className="contact-grid">
          <div data-reveal="left">
            <p className="contact-intro">
              Have a project in mind or just want to say hello? I&apos;m always open to new
              opportunities and collaborations.
            </p>
            <div className="contact-links">
              <a href="mailto:mafianastanley99@gmail.com" className="contact-link-item">
                <div className="contact-link-icon">✉</div>
                <div>
                  <div className="contact-link-label">Email</div>
                  <div className="contact-link-value">mafianastanley99@gmail.com</div>
                </div>
              </a>
              <a
                href="https://wa.me/message/BODI4HXFWC2MM1"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item"
              >
                <div className="contact-link-icon">💬</div>
                <div>
                  <div className="contact-link-label">WhatsApp</div>
                  <div className="contact-link-value">Chat with me directly</div>
                </div>
              </a>
            </div>
          </div>

          <div data-reveal="right">
            <div className="availability-badge">
              <div className="availability-dot" />
              <div className="availability-text">Available for new projects</div>
            </div>
            <p className="contact-note">
              Response time is typically within 24 hours. Whether it&apos;s a quick question
              or a full project brief, reach out and let&apos;s build something great together.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
