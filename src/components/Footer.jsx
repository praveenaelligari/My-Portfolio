import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">
          <span className="logo-bracket">&lt;</span>Praveena<span className="logo-bracket">/&gt;</span>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} Elligari Praveena. Built with React &amp; passion.
        </p>
        <div className="footer-links">
          <a href="https://github.com/praveenaelligari" target="_blank" rel="noreferrer"><i className="fab fa-github" /></a>
          <a href="https://www.linkedin.com/in/praveena-elligari" target="_blank" rel="noreferrer"><i className="fab fa-linkedin" /></a>
          <a href="mailto:praveenaelligari@gmail.com"><i className="fas fa-envelope" /></a>
        </div>
      </div>
    </footer>
  );
}
