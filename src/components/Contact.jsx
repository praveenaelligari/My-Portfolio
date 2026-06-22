import React, { useState } from 'react';
import { AnimatedSection } from '../hooks';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setStatus('sent');
    setTimeout(() => setStatus(''), 4000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="section section-alt" id="contact">
      <div className="container">
        <AnimatedSection>
          <div className="section-head">
            <p className="section-label">// get in touch</p>
            <h2 className="section-title">Let's <span className="gradient-text">Connect</span></h2>
            <p className="section-sub">Have a project in mind or want to collaborate? Reach out!</p>
          </div>
        </AnimatedSection>

        <div className="contact-grid">
          <AnimatedSection delay={100}>
            <div className="contact-info">
              <h3 className="contact-info-title">Contact Details</h3>
              {[
                { icon: 'fa-envelope', label: 'Email', value: 'praveenaelligari@gmail.com', href: 'mailto:praveenaelligari@gmail.com' },
                { icon: 'fa-phone', label: 'Phone', value: '+91 7013565135', href: 'tel:+917013565135' },
                { icon: 'fa-map-marker-alt', label: 'Location', value: 'India', href: null },
              ].map(item => (
                <div className="contact-item" key={item.label}>
                  <div className="contact-item-icon"><i className={`fas ${item.icon}`} /></div>
                  <div>
                    <p className="contact-item-label">{item.label}</p>
                    {item.href
                      ? <a href={item.href} className="contact-item-value">{item.value}</a>
                      : <p className="contact-item-value">{item.value}</p>
                    }
                  </div>
                </div>
              ))}

              <div className="contact-socials">
                <a href="https://github.com/praveenaelligari" target="_blank" rel="noreferrer" className="social-btn">
                  <i className="fab fa-github" />
                </a>
                <a href="https://www.linkedin.com/in/praveena-elligari" target="_blank" rel="noreferrer" className="social-btn">
                  <i className="fab fa-linkedin" />
                </a>
                <a href="mailto:praveenaelligari@gmail.com" className="social-btn">
                  <i className="fas fa-envelope" />
                </a>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <form className="contact-form" onSubmit={handleSubmit}>
              {status === 'sent' && (
                <div className="form-success">
                  <i className="fas fa-check-circle" /> Message sent! I'll get back to you soon.
                </div>
              )}
              <div className="form-group">
                <label htmlFor="cf-name">Name</label>
                <input id="cf-name" type="text" name="name" required placeholder="Your name" value={form.name} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="cf-email">Email</label>
                <input id="cf-email" type="email" name="email" required placeholder="your@email.com" value={form.email} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="cf-message">Message</label>
                <textarea id="cf-message" name="message" rows="5" required placeholder="Tell me about your project..." value={form.message} onChange={handleChange} />
              </div>
              <button type="submit" className="btn-primary full-width">
                <i className="fas fa-paper-plane" /> Send Message
              </button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
