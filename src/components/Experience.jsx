import React from 'react';
import { experience } from '../data';
import { AnimatedSection } from '../hooks';

export default function Experience() {
  return (
    <section className="section section-alt" id="experience">
      <div className="container">
        <AnimatedSection>
          <div className="section-head">
            <p className="section-label">// journey</p>
            <h2 className="section-title">Experience &amp; <span className="gradient-text">Education</span></h2>
            <p className="section-sub">My path from classroom to code</p>
          </div>
        </AnimatedSection>

        <div className="timeline">
          {experience.map((item, i) => (
            <AnimatedSection key={i} delay={i * 100}>
              <div className={`timeline-item ${item.type}`}>
                <div className="timeline-icon">
                  <i className={`fas ${item.icon}`} />
                </div>
                <div className="timeline-card">
                  <div className="timeline-meta">
                    <span className={`timeline-badge ${item.type}`}>
                      {item.type === 'work' ? 'Work' : 'Education'}
                    </span>
                    <span className="timeline-date">
                      <i className="fas fa-calendar-alt" /> {item.date}
                    </span>
                  </div>
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-company">
                    <i className="fas fa-building" /> {item.company}
                  </p>
                  <p className="timeline-desc">{item.description}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
