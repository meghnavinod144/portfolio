import React from 'react'

const About = () => {
  const skills = [
    'JavaScript', 'React', 'Node.js', 'HTML/CSS', 
    'Python', 'MongoDB', 'Git', 'Responsive Design'
  ]

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate full-stack developer with a love for creating innovative 
              digital solutions. With experience in modern web technologies, I enjoy 
              turning complex problems into simple, beautiful designs.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, 
              contributing to open-source projects, or sharing knowledge with the 
              developer community. I believe in continuous learning and always 
              strive to stay updated with the latest industry trends.
            </p>
            <p>
              I'm currently seeking opportunities to work on challenging projects 
              and collaborate with talented teams to build amazing products.
            </p>
          </div>
          <div className="about-skills">
            <h3>Skills & Technologies</h3>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div key={index} className="skill-item">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About