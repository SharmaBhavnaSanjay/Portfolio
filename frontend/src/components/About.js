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
              I am a dedicated Shopify developer with <strong>1.5 years of professional experience</strong> in developing 
              and optimizing e-commerce solutions. My expertise encompasses the full spectrum of Shopify platform 
              development, from custom theme creation to advanced API integrations.
            </p>
            <p className="about-paragraph">
              I specialize in creating custom Shopify themes using Liquid templating, developing seamless 
              integrations with third-party applications, and optimizing store performance to maximize conversion rates. 
              My technical proficiency includes working with Shopify APIs, customizing storefronts, and implementing 
              advanced features that enhance user experience and drive business results.
            </p>
            <p className="about-paragraph">
              I maintain a commitment to continuous learning and stay current with the latest Shopify features and 
              industry best practices to deliver innovative solutions that contribute to business growth and success.
            </p>
          </div>
          <div className="about-highlights">
            <div className="highlight-item">
              <div className="highlight-icon">🎯</div>
              <h3>Focused Expertise</h3>
              <p>Dedicated to Shopify platform with deep understanding of its capabilities</p>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon">⚡</div>
              <h3>Performance First</h3>
              <p>Optimizing stores for speed, SEO, and conversion rates</p>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon">🔧</div>
              <h3>Custom Solutions</h3>
              <p>Building tailored themes and integrations that meet specific business needs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

