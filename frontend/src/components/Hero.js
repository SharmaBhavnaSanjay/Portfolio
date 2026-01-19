import React from 'react';
import './Hero.css';

const Hero = ({ data, projectsCount = 0 }) => {
  if (!data) return null;

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      // If not on home page, navigate to home with hash
      window.location.href = `/#${sectionId}`;
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span>✨ Shopify Developer</span>
          </div>
          <h1 className="hero-title">
            <span className="gradient-text">{data.name || 'Your Name'}</span>
          </h1>
          <p className="hero-subtitle">{data.title || 'Shopify Developer'} | E-commerce Specialist</p>
          <p className="hero-description">
            {data.bio || 'Experienced Shopify developer with 1.5 years of expertise in building custom e-commerce solutions, theme development, and app integrations.'}
          </p>
          <div className="hero-buttons">
            <button onClick={() => scrollToSection('projects')} className="btn btn-primary">
              <span>View My Work</span>
              <span className="btn-arrow">→</span>
            </button>
            <button onClick={() => scrollToSection('contact')} className="btn btn-secondary">
              <span>Get In Touch</span>
              <span className="btn-arrow">→</span>
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">1.5+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{projectsCount > 0 ? `${projectsCount}+` : '23+'}</div>
              <div className="stat-label">Stores Built</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Client Success</div>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-glow"></div>
          <div className="code-block">
            <div className="code-header">
              <span className="code-dot"></span>
              <span className="code-dot"></span>
              <span className="code-dot"></span>
            </div>
            <div className="code-content">
              <span className="code-line">
                <span className="code-keyword">const</span> developer = {'{'}
              </span>
              <span className="code-line">
                &nbsp;&nbsp;platform: <span className="code-string">'Shopify'</span>,
              </span>
              <span className="code-line">
                &nbsp;&nbsp;experience: <span className="code-number">1.5</span>,
              </span>
              <span className="code-line">
                &nbsp;&nbsp;skills: [<span className="code-string">'Liquid'</span>, <span className="code-string">'Theme Dev'</span>, <span className="code-string">'API'</span>]
              </span>
              <span className="code-line">{'}'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

