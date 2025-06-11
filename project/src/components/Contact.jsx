import React from 'react'

const Contact = () => {
  const socialLinks = [
    { name: 'LinkedIn', url: '#', icon: '💼' },
    { name: 'GitHub', url: 'https://github.com/meghnavinod144', icon: '🐱' },
    { name: 'Twitter', url: '#', icon: '🐦' },
    { name: 'Email', url: 'mailto:meghnavinod144@gmail.com', icon: '📧' }
  ]

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <div className="contact-text">
            <p>
              I'm always interested in hearing about new opportunities and exciting projects. 
              Whether you have a question or just want to say hi, feel free to reach out!
            </p>
            <div className="contact-info">
              <div className="contact-item">
                <h3>Email</h3>
                <a href="mailto:meghnavinod144@gmail.com">meghnavinod144@gmail.com</a>
              </div>
              <div className="contact-item">
                <h3>Location</h3>
                <p>Thiruvananthapuram, Kerala, India</p>
              </div>
            </div>
          </div>
          <div className="social-links">
            <h3>Connect With Me</h3>
            <div className="social-grid">
              {socialLinks.map((link, index) => (
                <a 
                  key={index}
                  href={link.url}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.name}
                >
                  <span className="social-icon">{link.icon}</span>
                  <span className="social-name">{link.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact