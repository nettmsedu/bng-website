'use client';

import Link from 'next/link';
import { useState } from 'react';

const SKILLS = [
  '🌾 Farming', '📚 Teaching', '🔧 Repair', '🍳 Cooking', '💻 IT / Tech',
  '🚗 Transport', '🏥 Healthcare', '🎨 Arts / Craft', '🏗️ Construction', '📸 Photography',
];

function AlertBox({ alert }) {
  if (!alert) return null;
  return (
    <div className={`alert alert-${alert.type}`}>
      <i className={`fas fa-${alert.type === 'success' ? 'check-circle' : 'exclamation-circle'}`}></i>
      {alert.message}
    </div>
  );
}

function useDemoForm(successMessage) {
  const [alert, setAlert] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setAlert(null);
    setTimeout(() => {
      setSubmitting(false);
      setAlert({ type: 'success', message: successMessage });
    }, 1400);
  };
  return { alert, submitting, submit };
}

export default function JoinPage() {
  const [tab, setTab] = useState(0);
  const [skills, setSkills] = useState(new Set());
  const [hours, setHours] = useState(10);

  const toggleSkill = (s) => {
    setSkills((prev) => {
      const next = new Set(prev);
      if (next.has(s)) next.delete(s);
      else next.add(s);
      return next;
    });
  };

  const volForm = useDemoForm('🎉 Registration successful! Check WhatsApp for your BC Wallet link. Welcome to bNg!');
  const bForm = useDemoForm('✅ Listing submitted! Admin will review and publish within 24 hours.');
  const csrForm = useDemoForm('📧 Thank you! Our partnership team will contact you within 2 business days.');

  return (
    <>
      <section className="page-hero" style={{ minHeight: '280px' }}>
        <div>
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <span>Join Us</span>
          </div>
          <h1>Join the <span>Movement</span></h1>
          <p>Register free in 2 minutes. No money required. Start earning Barter Credits today.</p>
        </div>
      </section>

      <div className="join-layout">
        <div className="join-form-box reveal">
          <div className="tabs-nav">
            <button className={`tab-btn${tab === 0 ? ' active' : ''}`} onClick={() => setTab(0)}>
              <i className="fas fa-hand-holding-heart"></i> Volunteer / Member
            </button>
            <button className={`tab-btn${tab === 1 ? ' active' : ''}`} onClick={() => setTab(1)}>
              <i className="fas fa-exchange-alt"></i> Barter Enrollment
            </button>
            <button className={`tab-btn${tab === 2 ? ' active' : ''}`} onClick={() => setTab(2)}>
              <i className="fas fa-building"></i> CSR Partner
            </button>
          </div>

          {/* VOLUNTEER */}
          {tab === 0 && (
            <div className="tab-panel active">
              <div className="step-indicator">
                <div className="step-dot done"></div>
                <div className="step-dot active"></div>
                <div className="step-dot"></div>
              </div>
              <h2 style={{ fontSize: '24px', color: 'var(--dark-green)', marginBottom: '6px' }}>Volunteer Registration</h2>
              <p style={{ color: 'var(--gray)', fontSize: '14px', marginBottom: '28px' }}>
                Join as a member and start contributing your time &amp; skills to earn Barter Credits.
              </p>
              <form onSubmit={volForm.submit}>
                <AlertBox alert={volForm.alert} />
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input type="text" className="form-control" placeholder="Raju Kumar" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input type="tel" className="form-control" placeholder="9876543210" required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">State *</label>
                    <select className="form-control form-select" required defaultValue="">
                      <option value="" disabled>Select State</option>
                      <option>Telangana</option><option>Andhra Pradesh</option><option>Maharashtra</option>
                      <option>Karnataka</option><option>Tamil Nadu</option><option>Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">City / District *</label>
                    <input type="text" className="form-control" placeholder="Hyderabad" required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Pincode *</label>
                    <input type="text" className="form-control" placeholder="500082" maxLength={6} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" placeholder="you@email.com" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Your Primary Skills (select all that apply)</label>
                  <div className="skill-chips">
                    {SKILLS.map((s) => (
                      <span
                        key={s}
                        className={`skill-chip${skills.has(s) ? ' selected' : ''}`}
                        onClick={() => toggleSkill(s)}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">
                    Available Hours / Month:{' '}
                    <span style={{ color: 'var(--green)', fontWeight: 800 }}>{hours} hours</span>
                  </label>
                  <input
                    type="range" min="2" max="40" value={hours} step="2"
                    style={{ width: '100%', accentColor: 'var(--green)' }}
                    onChange={(e) => setHours(Number(e.target.value))}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Referral Code (optional)</label>
                  <input type="text" className="form-control" placeholder="Enter your referrer's code" />
                </div>
                <div className="form-check">
                  <input type="checkbox" id="greenConsent" required />
                  <label htmlFor="greenConsent">
                    I agree to participate in bNg&apos;s Green Rating activities and community guidelines.
                  </label>
                </div>
                <div className="form-check">
                  <input type="checkbox" id="privacyConsent" required />
                  <label htmlFor="privacyConsent">
                    I have read and agree to the{' '}
                    <a href="#" style={{ color: 'var(--green)', fontWeight: 600 }}>Privacy Policy</a> and{' '}
                    <a href="#" style={{ color: 'var(--green)', fontWeight: 600 }}>Terms of Use</a>.
                  </label>
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '8px', fontSize: '16px', padding: '16px' }}
                  disabled={volForm.submitting}
                >
                  <i className="fas fa-rocket"></i>{' '}
                  {volForm.submitting ? 'Please wait...' : 'Register Free → Get BC Wallet Instantly'}
                </button>
              </form>
            </div>
          )}

          {/* BARTER */}
          {tab === 1 && (
            <div className="tab-panel active">
              <h2 style={{ fontSize: '24px', color: 'var(--dark-green)', marginBottom: '6px' }}>Barter Exchange Enrollment</h2>
              <p style={{ color: 'var(--gray)', fontSize: '14px', marginBottom: '28px' }}>
                List what you offer and what you need. Our system finds your match automatically.
              </p>
              <form onSubmit={bForm.submit}>
                <AlertBox alert={bForm.alert} />
                <div className="form-group">
                  <label className="form-label">What do you OFFER? *</label>
                  <select className="form-control form-select" required defaultValue="">
                    <option value="" disabled>Select Category</option>
                    <option>🌾 Farm Produce</option><option>🔧 Repair Services</option>
                    <option>📚 Education / Tutoring</option><option>🍳 Food / Cooking</option>
                    <option>💻 Digital Services</option><option>🏥 Healthcare</option>
                    <option>🚗 Transport</option><option>🎨 Arts &amp; Craft</option>
                    <option>👔 Clothing / Tailoring</option><option>🛠️ Labour / Construction</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Describe your Offer *</label>
                  <textarea className="form-control" rows={3} placeholder="e.g. I can repair bicycles, motorcycles. I have 5 years experience. Can do at your location." required />
                </div>
                <div className="form-group">
                  <label className="form-label">What do you NEED in return? *</label>
                  <select className="form-control form-select" required defaultValue="">
                    <option value="" disabled>Select Category</option>
                    <option>🌾 Farm Produce</option><option>🔧 Repair Services</option>
                    <option>📚 Education / Tutoring</option><option>🍳 Food / Cooking</option>
                    <option>💻 Digital Services</option><option>🏥 Healthcare</option>
                    <option>🚗 Transport</option><option>🎨 Arts &amp; Craft</option>
                    <option>👔 Clothing / Tailoring</option><option>🛠️ Labour / Construction</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Describe what you Need *</label>
                  <textarea className="form-control" rows={3} placeholder="e.g. Need rice or vegetables, 5 kg per month. Open to any seasonal produce." required />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Exchange Radius *</label>
                    <select className="form-control form-select" defaultValue="District-wide">
                      <option>2 km</option><option>5 km</option><option>10 km</option>
                      <option>District-wide</option><option>State-wide</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Offer Valid For *</label>
                    <select className="form-control form-select" defaultValue="1 month">
                      <option>1 week</option><option>2 weeks</option>
                      <option>1 month</option><option>3 months</option><option>Ongoing</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Your Phone (for match notification) *</label>
                  <input type="tel" className="form-control" placeholder="9876543210" required />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '8px', fontSize: '16px', padding: '16px' }}
                  disabled={bForm.submitting}
                >
                  <i className="fas fa-paper-plane"></i>{' '}
                  {bForm.submitting ? 'Please wait...' : 'Post My Listing — Goes Live After Approval'}
                </button>
              </form>
            </div>
          )}

          {/* CSR */}
          {tab === 2 && (
            <div className="tab-panel active">
              <h2 style={{ fontSize: '24px', color: 'var(--dark-green)', marginBottom: '6px' }}>Corporate / CSR Partner</h2>
              <p style={{ color: 'var(--gray)', fontSize: '14px', marginBottom: '28px' }}>
                Partner with bNg to amplify your CSR impact. Transparent, auditable, community-driven.
              </p>
              <form onSubmit={csrForm.submit}>
                <AlertBox alert={csrForm.alert} />
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Company Name *</label>
                    <input type="text" className="form-control" placeholder="ABC Pvt. Ltd." required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">CIN Number</label>
                    <input type="text" className="form-control" placeholder="U74999TG2020PTC137234" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">CSR Contact Person *</label>
                    <input type="text" className="form-control" placeholder="Dr. Priya Sharma" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Designation *</label>
                    <input type="text" className="form-control" placeholder="CSR Head" required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Email *</label>
                    <input type="email" className="form-control" placeholder="csr@company.com" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone *</label>
                    <input type="tel" className="form-control" placeholder="9876543210" required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Area of Interest (check all that apply)</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', marginTop: '8px' }}>
                    {['☀️ Green Energy', '👩 Women Empowerment', '📚 Education', '🌾 Rural Development', '🏥 Health', '🌳 Environment'].map((x, i) => (
                      <div className="form-check" key={x}>
                        <input type="checkbox" id={`csr${i}`} />
                        <label htmlFor={`csr${i}`}>{x}</label>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Approximate CSR Budget</label>
                  <select className="form-control form-select" defaultValue="Under ₹5 Lakhs">
                    <option>Under ₹5 Lakhs</option>
                    <option>₹5–25 Lakhs</option>
                    <option>₹25–100 Lakhs</option>
                    <option>₹1 Crore+</option>
                    <option>Let&apos;s discuss</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Message / Custom Enquiry</label>
                  <textarea className="form-control" rows={4} placeholder="Tell us about your CSR goals and how you'd like to partner with bNg..." />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '8px', fontSize: '16px', padding: '16px' }}
                  disabled={csrForm.submitting}
                >
                  <i className="fas fa-handshake"></i>{' '}
                  {csrForm.submitting ? 'Please wait...' : 'Send Partnership Enquiry'}
                </button>
              </form>
            </div>
          )}
        </div>

        {/* SIDEBAR */}
        <div className="join-sidebar reveal">
          {[
            { i: '🪙', t: 'Instant BC Wallet', d: 'Get your Barter Credits wallet activated the moment you register. Start earning immediately.' },
            { i: '☀️', t: 'Redeem for Real Products', d: 'Solar kits, EV cycles, organic produce, startup kits — all redeemable with BCs.' },
            { i: '🤝', t: 'Barter Exchange Access', d: 'List your skills and goods. Get matched with members across your district automatically.' },
            { i: '📱', t: 'WhatsApp Support', d: 'Get notified on WhatsApp for every match, BC credit, and camp reminder.' },
            { i: '💎', t: 'Green Rating System', d: 'Contribute more → rise through Bronze → Silver → Gold → Platinum tiers. Each tier unlocks bigger rewards.' },
          ].map((b) => (
            <div key={b.t} className="benefit-item">
              <div className="benefit-icon">{b.i}</div>
              <div>
                <div className="benefit-title">{b.t}</div>
                <div className="benefit-desc">{b.d}</div>
              </div>
            </div>
          ))}
          <div className="referral-info">
            <h4><i className="fas fa-link"></i> Get Your Unique Referral Link</h4>
            <p>After registering, you&apos;ll get a unique link (mybng.net/join/YOURID). Share it and earn BC credits for every member who joins!</p>
          </div>
          <div style={{ background: 'var(--mint)', borderRadius: 'var(--radius)', padding: '20px', marginTop: '12px', textAlign: 'center' }}>
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>🔒</div>
            <div style={{ fontWeight: 700, fontSize: '14px', color: 'var(--dark-green)', marginBottom: '4px' }}>Your Data is Safe</div>
            <div style={{ fontSize: '13px', color: 'var(--gray)' }}>
              We never sell your data. Aadhaar OTP login available for verified members. HTTPS secured.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
