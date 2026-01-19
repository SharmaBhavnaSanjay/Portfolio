import React from 'react';
import './Skills.css';

const Skills = ({ data }) => {
  if (!data || !data.length) return null;

  return (
    <section id="skills" className="skills">
      <h2 className="section-title">Skills & Technologies</h2>
      <div className="skills-container">
        {data.map((skillCategory, index) => (
          <div key={index} className="skill-category">
            <h3 className="skill-category-title">{skillCategory.category}</h3>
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


