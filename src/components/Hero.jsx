import React, { useEffect, useRef } from 'react';

export default function Hero() {
  const titleRef = useRef(null);

  useEffect(() => {
    const roles = ['Full Stack Developer', 'React Enthusiast', 'Java Developer', 'UI/UX Thinker'];
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeout;

    function type() {
      const current = roles[roleIndex];
      if (titleRef.current) {
        titleRef.current.textContent = current.substring(0, charIndex);
      }
      if (!deleting && charIndex < current.length) {
        charIndex++;
        timeout = setTimeout(type, 80);
      } else if (!deleting && charIndex === current.length) {
        deleting = true;
        timeout = setTimeout(type, 1800);
      } else if (deleting && charIndex > 0) {
        charIndex--;
        timeout = setTimeout(type, 40);
      } else {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        timeout = setTimeout(type, 300);
      }
    }
    type();
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="hero" id="home">
      {/* Animated background blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="grid-dots" />

      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot" />
          Available for opportunities
        </div>

        <h1 className="hero-name">
          Elligari <span className="gradient-text">Praveena</span>
        </h1>

        <div className="hero-role">
          <span ref={titleRef} className="typing-text" />
          <span className="cursor">|</span>
        </div>

        <p className="hero-desc">
          I craft high-performance web apps with clean code, thoughtful design,
          and a passion for turning complex problems into elegant solutions.
        </p>

        <div className="hero-stats">
          <div className="stat"><span className="stat-num">5+</span><span className="stat-label">Projects</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-num">8.66</span><span className="stat-label">CGPA</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-num">3</span><span className="stat-label">Months Intern</span></div>
        </div>

        <div className="hero-cta">
          <button className="btn-primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            <i className="fas fa-rocket" /> View Projects
          </button>
          <a href="/PRAVEENA_Elligari_Resume.pdf" download className="btn-outline">
            <i className="fas fa-download" /> Resume
          </a>
          <a href="https://www.linkedin.com/in/praveena-elligari" target="_blank" rel="noreferrer" className="btn-icon" title="LinkedIn">
            <i className="fab fa-linkedin" />
          </a>
          <a href="https://github.com/praveenaelligari" target="_blank" rel="noreferrer" className="btn-icon" title="GitHub">
            <i className="fab fa-github" />
          </a>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  );
}
