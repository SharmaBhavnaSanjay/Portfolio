import React, { useState } from 'react';
import './Projects.css';

const Projects = ({ data }) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (!data || !data.length) return null;

  const filteredProjects = data.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (project.company && project.company.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Define the order for featured projects
  const featuredOrder = ['MyFitness', 'Dennis Lingo', 'Villain', 'Botanic Hearth India', 'Botanic Hearth USA', 'Ishin', 'PartyPropz'];
  
  const filteredFeatured = filteredProjects
    .filter(p => p.featured)
    .sort((a, b) => {
      const indexA = featuredOrder.indexOf(a.title);
      const indexB = featuredOrder.indexOf(b.title);
      // If both are in the order array, sort by their position
      if (indexA !== -1 && indexB !== -1) return indexA - indexB;
      // If only A is in the order, it comes first
      if (indexA !== -1) return -1;
      // If only B is in the order, it comes first
      if (indexB !== -1) return 1;
      // If neither is in the order, maintain original order
      return 0;
    });
  
  const filteredOther = filteredProjects.filter(p => !p.featured);

  return (
    <section id="projects" className="projects">
      <h2 className="section-title">Portfolio Projects</h2>
      <p className="projects-subtitle">
        📊 {data.length} Shopify stores built | 🎯 Multi-brand expertise | 💡 Custom solutions
      </p>
      <div className="projects-search">
        <div className="search-wrapper">
          <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="text"
            placeholder="Search projects, technologies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        {searchTerm && (
          <span className="search-results">
            {filteredProjects.length} result{filteredProjects.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>
      {filteredProjects.length === 0 ? (
        <div className="no-projects">
          <p>No projects found matching "{searchTerm}"</p>
          <button onClick={() => setSearchTerm('')} className="clear-search-btn">
            Clear Search
          </button>
        </div>
      ) : (
        <>
          {filteredFeatured.length > 0 && (
            <div className="featured-section">
              <h3 className="featured-title">Featured Projects</h3>
              <p className="featured-subtitle">Key projects showcasing advanced Shopify development expertise</p>
              <div className="projects-container featured-container">
                {filteredFeatured.map((project) => (
                  <div key={project.id} className={`project-card featured`}>
                    <div className="project-header">
                      <h3 className="project-title">{project.title}</h3>
                      <div className="project-links">
                        {project.github && (
                          <a 
                            href={project.github} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="project-link"
                            aria-label={`View ${project.title} on GitHub`}
                            title="GitHub"
                          >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                            </svg>
                          </a>
                        )}
                        {project.demo && (
                          <a 
                            href={project.demo} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="project-link"
                            aria-label={`View ${project.title} demo`}
                            title="Live Demo"
                          >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                              <polyline points="15 3 21 3 21 9"></polyline>
                              <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                          </a>
                        )}
                        {project.link && project.link !== '#' && !project.github && !project.demo && (
                          <a 
                            href={project.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="project-link"
                            aria-label={`View ${project.title}`}
                            title="View Project"
                          >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                              <polyline points="15 3 21 3 21 9"></polyline>
                              <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="project-description">{project.description}</p>
                    <div className="project-technologies">
                      {project.technologies && project.technologies.map((tech, index) => (
                        <span key={index} className="project-tech-tag">{tech}</span>
                      ))}
                    </div>
                    <div className="project-badges">
                      <div className="project-shopify-badge">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M15.637 19.567a.809.809 0 01-.809-.808v-4.18h-4.18a.81.81 0 01-.81-.81c0-.448.362-.81.81-.81h4.99c.448 0 .81.362.81.81v4.99a.81.81 0 01-.811.81zm-8.817 0a.81.81 0 01-.81-.81v-4.99c0-.448.363-.81.81-.81h4.99c.448 0 .81.362.81.81 0 .448-.362.81-.81.81H7.608v4.18a.81.81 0 01-.788.81zm-.81-10.362c0 .448.363.81.81.81h4.18v4.18c0 .448.362.81.81.81.448 0 .81-.362.81-.81V9.405c0-.448-.362-.81-.81-.81H6.81a.81.81 0 00-.81.81zm13.626 0c0 .448-.362.81-.81.81h-4.18v4.18a.81.81 0 01-.81.81.81.81 0 01-.81-.81V9.405c0-.448.362-.81.81-.81h4.99c.448 0 .81.362.81.81z"/>
                        </svg>
                        <span>Shopify</span>
                      </div>
                      {project.company && (
                        <div className="project-company-badge">
                          <span>{project.company}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {filteredOther.length > 0 && (
            <div className="other-projects-section">
              <h3 className="other-projects-title">Additional Projects</h3>
              <div className="projects-container">
                {filteredOther.map((project) => (
                  <div key={project.id} className="project-card">
                    <div className="project-header">
                      <h3 className="project-title">{project.title}</h3>
                      <div className="project-links">
                        {project.github && (
                          <a 
                            href={project.github} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="project-link"
                            aria-label={`View ${project.title} on GitHub`}
                            title="GitHub"
                          >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                            </svg>
                          </a>
                        )}
                        {project.demo && (
                          <a 
                            href={project.demo} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="project-link"
                            aria-label={`View ${project.title} demo`}
                            title="Live Demo"
                          >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                              <polyline points="15 3 21 3 21 9"></polyline>
                              <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                          </a>
                        )}
                        {project.link && project.link !== '#' && !project.github && !project.demo && (
                          <a 
                            href={project.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="project-link"
                            aria-label={`View ${project.title}`}
                            title="View Project"
                          >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                              <polyline points="15 3 21 3 21 9"></polyline>
                              <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="project-description">{project.description}</p>
                    <div className="project-technologies">
                      {project.technologies && project.technologies.map((tech, index) => (
                        <span key={index} className="project-tech-tag">{tech}</span>
                      ))}
                    </div>
                    <div className="project-badges">
                      <div className="project-shopify-badge">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M15.637 19.567a.809.809 0 01-.809-.808v-4.18h-4.18a.81.81 0 01-.81-.81c0-.448.362-.81.81-.81h4.99c.448 0 .81.362.81.81v4.99a.81.81 0 01-.811.81zm-8.817 0a.81.81 0 01-.81-.81v-4.99c0-.448.363-.81.81-.81h4.99c.448 0 .81.362.81.81 0 .448-.362.81-.81.81H7.608v4.18a.81.81 0 01-.788.81zm-.81-10.362c0 .448.363.81.81.81h4.18v4.18c0 .448.362.81.81.81.448 0 .81-.362.81-.81V9.405c0-.448-.362-.81-.81-.81H6.81a.81.81 0 00-.81.81zm13.626 0c0 .448-.362.81-.81.81h-4.18v4.18a.81.81 0 01-.81.81.81.81 0 01-.81-.81V9.405c0-.448.362-.81.81-.81h4.99c.448 0 .81.362.81.81z"/>
                        </svg>
                        <span>Shopify</span>
                      </div>
                      {project.company && (
                        <div className="project-company-badge">
                          <span>{project.company}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default Projects;
