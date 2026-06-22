import React from 'react';
import { skills } from '../data';
import { AnimatedSection } from '../hooks';

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <AnimatedSection>
          <div className="section-head">
            <p className="section-label">// tech stack</p>
            <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>
            <p className="section-sub">Tools and technologies I work with</p>
          </div>
        </AnimatedSection>

        <div className="skills-grid">
          {skills.map((skill, i) => (
            <AnimatedSection key={skill.name} delay={i * 60}>
              <div className="skill-card" style={{ '--skill-color': skill.color }}>
                <div className="skill-icon">
                  <i className={skill.icon} style={{ color: skill.color }} />
                </div>
                <div className="skill-info">
                  <div className="skill-top">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percent">{skill.level}%</span>
                  </div>
                  <div className="skill-bar-bg">
                    <div
                      className="skill-bar-fill"
                      style={{ width: `${skill.level}%`, background: skill.color }}
                    />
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
