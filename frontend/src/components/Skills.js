import React from 'react';
import './Skills.css';

const skillEmojis = {
  'Shopify Core': '🛍️',
  'Shopify Advanced': '🔌',
  'Frontend Development': '🎨',
  'E-commerce': '💰',
  'Tools & Technologies': '🛠️'
};

const Skills = ({ data }) => {
  if (!data || !data.length) return null;

  return (
    <section id="skills" className="skills">
      <h2 className="section-title">Technical Expertise</h2>
      <p className="skills-subtitle">Comprehensive skill set across Shopify platform and web development</p>
      <div className="skills-container">
        {data.map((skillCategory, index) => (
          <div key={index} className="skill-category">
            <div className="skill-category-header">
              <span className="skill-emoji">{skillEmojis[skillCategory.category] || '⭐'}</span>
              <h3 className="skill-category-title">{skillCategory.category}</h3>
            </div>
            <div className="skill-items">
              {skillCategory.items && skillCategory.items.map((skill, skillIndex) => (
                <div key={skillIndex} className="skill-item">
                  <span className="skill-name">{skill}</span>
                  <div className="skill-bar">
                    <div 
                      className="skill-progress" 
                      style={{ width: `${85 + Math.random() * 15}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;


