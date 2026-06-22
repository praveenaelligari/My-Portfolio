import React, { useState } from 'react';
import { projects } from '../data';
import { AnimatedSection } from '../hooks';

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const featured = projects.filter(p => p.featured);
  const rest = projects.filter(p => !p.featured);
  const displayed = filter === 'all' ? projects : filter === 'featured' ? featured : rest;

  return (
    <section className="section" id="projects">
      <div className="container">
        <AnimatedSection>
          <div className="section-head">
            <p className="section-label">// my work</p>
            <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
            <p className="section-sub">Things I've built with passion and purpose</p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="filter-tabs">
            {['all', 'featured', 'other'].map(f => (
              <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <div className="projects-grid">
          {displayed.map((project, i) => (
            <AnimatedSection key={project.id} delay={i * 80}>
              <div className="project-card" style={{ '--accent': project.color }}>
                <div className="project-img-wrap">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    onLoad={e => e.target.classList.add('loaded')}
                    className="project-img"
                  />
                  <div className="project-img-overlay">
                    <a href={project.github} target="_blank" rel="noreferrer" className="overlay-btn">
                      <i className="fab fa-github" /> GitHub
                    </a>
                    {project.demo !== '#' && (
                      <a href={project.demo} target="_blank" rel="noreferrer" className="overlay-btn">
                        <i className="fas fa-external-link-alt" /> Live
                      </a>
                    )}
                  </div>
                </div>
                <div className="project-body">
                  {project.featured && <span className="project-badge">Featured</span>}
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map(t => <span key={t} className="tech-chip">{t}</span>)}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
