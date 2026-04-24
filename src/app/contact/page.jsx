'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function ContactPage() {
  const [alert, setAlert] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setAlert(null);
    setTimeout(() => {
      setSubmitting(false);
      setAlert({ type: 'success', message: '✅ Message sent! We will reply within 24 hours. For urgent help, WhatsApp us.' });
    }, 1400);
  };

  return (
    <>
      <section className="page-hero">
        <div>
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <span>Contact</span>
          </div>
          <h1>Get in <span>Touch</span></h1>
          <p>Questions, partnerships, or just want to know more? We&apos;d love to hear from you.</p>
        </div>
      </section>

      <div className="contact-grid">
        <div className="contact-form-box reveal">
          <h2 style={{ fontSize: '24px', color: 'var(--dark-green)', marginBottom: '6px' }}>Send Us a Message</h2>
          <p style={{ color: 'var(--gray)', fontSize: '14px', marginBottom: '28px' }}>
            We usually respond within 24 hours. For urgent support, use WhatsApp.
          </p>
          <form onSubmit={onSubmit}>
            {alert && (
              <div className={`alert alert-${alert.type}`}>
                <i className={`fas fa-${alert.type === 'success' ? 'check-circle' : 'exclamation-circle'}`}></i>
                {alert.message}
              </div>
            )}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Your Name *</label>
                <input type="text" className="form-control" placeholder="Raju Kumar" required />
              </div>
              <div className="form-group">
                <label className="form-label">Phone / WhatsApp *</label>
                <input type="tel" className="form-control" placeholder="9876543210" required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="you@email.com" />
              </div>
              <div className="form-group">
                <label className="form-label">Subject *</label>
                <select className="form-control form-select" required defaultValue="">
                  <option value="" disabled>Select Topic</option>
                  <option>General Enquiry</option>
                  <option>Membership / Registration</option>
                  <option>Barter Exchange</option>
                  <option>Government Schemes Help</option>
                  <option>CSR / Partnership</option>
                  <option>Media / Press</option>
                  <option>Technical Support</option>
                  <option>Volunteer with bNg</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Your Message *</label>
              <textarea className="form-control" rows={5} placeholder="Tell us how we can help you..." required />
            </div>
            <div className="form-check">
              <input type="checkbox" id="waConsent" required />
              <label htmlFor="waConsent">I agree to receive a reply via WhatsApp or Email from bNg.</label>
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', marginTop: '8px', fontSize: '16px', padding: '16px' }}
              disabled={submitting}
            >
              <i className="fas fa-paper-plane"></i> {submitting ? 'Please wait...' : 'Send Message'}
            </button>
          </form>
        </div>

        <div className="reveal">
          <div className="contact-info-card">
            <h3><i className="fas fa-map-marker-alt"></i> Our Office</h3>
            <p>Come visit us at our Hyderabad headquarters. We welcome volunteers, members, and partners.</p>
            {[
              { i: 'fas fa-home', t: 'Registered Address', v: '8-2-172, Flat No. 101, Punjagutta, Hyderabad, Telangana — 500082' },
              { i: 'fas fa-envelope', t: 'Email', v: 'mybng.net@gmail.com' },
              { i: 'fab fa-whatsapp', t: 'WhatsApp', v: 'Available for members 9am–7pm IST' },
              { i: 'fas fa-globe', t: 'Website', v: 'www.mybng.net' },
              { i: 'fas fa-shield-alt', t: 'NGO Registration', v: 'No. 869/2016, Telangana' },
            ].map((x) => (
              <div className="c-item" key={x.t}>
                <div className="c-item-icon"><i className={x.i}></i></div>
                <div>
                  <div className="c-item-title">{x.t}</div>
                  <div className="c-item-val">{x.v}</div>
                </div>
              </div>
            ))}
            <div className="map-placeholder">
              <i className="fas fa-map-marked-alt"></i>
              <p>Punjagutta, Hyderabad</p>
              <a
                className="btn btn-primary btn-sm"
                href="https://maps.google.com/?q=Punjagutta+Hyderabad"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fas fa-directions"></i> Get Directions
              </a>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: 'var(--radius)', padding: '24px', boxShadow: 'var(--shadow)', marginTop: '24px' }}>
            <h4 style={{ fontFamily: 'Poppins', fontSize: '17px', color: 'var(--dark-green)', marginBottom: '16px' }}>
              <i className="fas fa-clock" style={{ color: 'var(--green)' }}></i> Office Hours
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '14px', color: 'var(--gray)' }}>
              <div>Monday – Friday</div><div style={{ fontWeight: 700, color: 'var(--dark-green)' }}>10am – 6pm</div>
              <div>Saturday</div><div style={{ fontWeight: 700, color: 'var(--dark-green)' }}>10am – 2pm</div>
              <div>Sunday / Holidays</div><div style={{ fontWeight: 700, color: '#dc3545' }}>Closed</div>
            </div>
            <div style={{ background: 'var(--mint)', borderRadius: '8px', padding: '12px', marginTop: '14px', fontSize: '13px', color: 'var(--dark-green)' }}>
              <i className="fas fa-info-circle" style={{ color: 'var(--green)' }}></i>{' '}
              <strong>Members:</strong> WhatsApp support is available 7 days a week, 9am–7pm.
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: 'var(--radius)', padding: '24px', boxShadow: 'var(--shadow)', marginTop: '16px' }}>
            <h4 style={{ fontFamily: 'Poppins', fontSize: '17px', color: 'var(--dark-green)', marginBottom: '16px' }}>Follow Us</h4>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {[
                { i: 'fab fa-whatsapp', l: 'WhatsApp' },
                { i: 'fab fa-youtube', l: 'YouTube' },
                { i: 'fab fa-instagram', l: 'Instagram' },
                { i: 'fab fa-facebook-f', l: 'Facebook' },
              ].map((s) => (
                <a
                  href="#"
                  key={s.l}
                  className="social-link"
                  style={{ width: 'auto', padding: '0 16px', borderRadius: '8px', gap: '8px', fontSize: '13px', fontWeight: 600 }}
                >
                  <i className={s.i}></i> {s.l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
