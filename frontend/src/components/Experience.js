import React from 'react';
import './Experience.css';

const Experience = ({ data }) => {
  if (!data || !data.length) return null;

  return (
    <section id="experience" className="experience">
      <h2 className="section-title">Professional Experience</h2>
      <div className="experience-container">
        {data.map((exp, index) => (
          <div key={exp.id || index} className="experience-item">
            <div className="experience-timeline">
              <div className="timeline-dot"></div>
              {index !== data.length - 1 && <div className="timeline-line"></div>}
            </div>
            <div className="experience-content">
              <div className="experience-header">
                <div className="experience-title-group">
                  <h3 className="experience-position">{exp.position}</h3>
                  <span className="experience-duration">📅 {exp.duration}</span>
                </div>
                <span className="experience-company">{exp.company}</span>
              </div>
              <p className="experience-description">{exp.description}</p>
              <div className="experience-technologies">
                {exp.technologies && exp.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;


