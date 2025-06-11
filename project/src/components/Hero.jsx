import React from 'react'

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <div>
          <h1 className="hero-title">
            Hello, I'm <span className="highlight">Meghna</span>
          </h1>
          <p className="hero-subtitle">Full Stack Developer & Creative Problem Solver</p>
          <p className="hero-description">
            I create beautiful, functional web applications that deliver exceptional user experiences.
          </p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => scrollToSection('projects')}
            >
              View My Work
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => scrollToSection('contact')}
            >
              Get In Touch
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img 
            src="/IMG_20250503_184138.jpg" 
            alt="Meghna" 
            className="profile-image"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero