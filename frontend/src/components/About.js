import React from 'react';
import './About.css';

const About = ({ data }) => {
  if (!data) return null;

  return (
    <section id="about" className="about">
      <h2 className="section-title">About Me</h2>
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <p className="about-paragraph">
              I'm a passionate <strong>Shopify developer and e-commerce specialist</strong> with <strong>1.5+ years</strong> of 
              professional experience building high-performance stores for diverse brands. My focus is on creating seamless, 
              conversion-optimized shopping experiences through custom Liquid templates, advanced API integrations, and strategic store optimization.
            </p>
            <p className="about-paragraph">
              At <strong>Mensa Brands</strong>, I've successfully developed and maintained <strong>23+ Shopify stores</strong>, serving 
              leading brands including MyFitness, Dennis Lingo, Villain, Botanic Hearth, and many others. I specialize in building 
              scalable solutions that enhance user experience, maximize conversion rates, and drive measurable business growth.
            </p>
            <p className="about-paragraph">
              My expertise spans the complete Shopify ecosystem—from theme development and customization using Liquid templating, 
              to sophisticated integrations with third-party applications, API development, and performance optimization. I stay 
              committed to continuous learning and best practices to deliver innovative solutions that create real business impact.
            </p>
          </div>
          <div className="about-highlights">
            <div className="highlight-item">
              <div className="highlight-icon">🎯</div>
              <h3>Specialized Expertise</h3>
              <p>Deep mastery of Shopify platform with proven track record of building premium stores</p>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon">⚡</div>
              <h3>Performance Driven</h3>
              <p>Optimizing for speed, SEO, conversions, and user experience to maximize ROI</p>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon">🔧</div>
              <h3>Custom Solutions</h3>
              <p>Tailored themes and integrations that solve unique business challenges</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

