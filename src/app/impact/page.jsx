'use client';

import Link from 'next/link';
import { useState } from 'react';

const STATE_DATA = [
  { state: 'Telangana', members: 2140, color: 'var(--green)' },
  { state: 'Andhra Pradesh', members: 648, color: 'var(--amber)' },
  { state: 'Karnataka', members: 284, color: '#7c3aed' },
  { state: 'Maharashtra', members: 186, color: '#0ea5e9' },
  { state: 'Tamil Nadu', members: 92, color: '#ef4444' },
  { state: 'Others', members: 70, color: 'var(--gray)' },
];

const TESTIMONIALS = [
  { text: 'I repaired 20 cycles over 3 months and got solar lighting for my entire home. Not a single rupee changed hands. bNg made me believe in community again.', avatar: '👨‍🌾', name: 'Raju Kumar', role: 'Farmer • Krishna District • 🥇 Gold' },
  { text: 'As a single mother, I taught neighborhood kids for free. Now those hours earn me Barter Credits. I got organic vegetables for 6 months with zero money!', avatar: '👩‍🏫', name: 'Lakshmi Devi', role: 'Teacher • Warangal • 🥈 Silver' },
  { text: 'I helped 12 farmers apply for PM Suryaghar through bNg. Earned 18 BCs, redeemed for my son\'s startup kit. Pure Aatmanirbhar Bharat in action!', avatar: '👨‍💼', name: 'Venkat Rao', role: 'Volunteer • Hyderabad • 💎 Platinum' },
  { text: 'My tailoring shop had no customers during lockdown. Through bNg barter, I stitched uniforms for a farmer who gave me rice for 3 months. We both survived.', avatar: '👩‍🎨', name: 'Priya Sharma', role: 'Tailor • LB Nagar • 🥉 Bronze' },
  { text: 'I help run health camps. Doctor visits earn me 6 BC each. I redeemed for my mother\'s eyeglasses and a solar lamp for our porch. Dignity restored.', avatar: '👨‍⚕️', name: 'Dr. Srinivas', role: 'Doctor • Warangal • 💎 Platinum' },
  { text: 'I came to bNg as an Agnisveer veteran. The community skill-training helped me start a small logistics business. 18 months later, I employ 4 people.', avatar: '🪖', name: 'Kiran Reddy', role: 'Agnisveer Veteran • Hyderabad • 🥇 Gold' },
];

const MEDIA = [
  { outlet: 'Sakshi TV', title: 'How This Hyderabad NGO Is Running India\'s Only Barter Economy', date: 'March 2026', type: 'TV' },
  { outlet: 'Eenadu', title: 'Laxmi Sravanthi — The Quiet Revolutionary Of Punjagutta', date: 'February 2026', type: 'Newspaper' },
  { outlet: 'ETV Bharat', title: 'From Cycle Repairs To Solar Panels: The bNg Story', date: 'January 2026', type: 'Web' },
  { outlet: 'Deccan Chronicle', title: 'NGO Delivers Flood Relief 48 Hours Before Govt Response', date: 'October 2023', type: 'Newspaper' },
];

const GALLERY = [
  { e: '🤝', t: 'Barter Mela — Ameerpet', d: 'March 2026 · 320 attendees' },
  { e: '🧘', t: 'Community Yoga Camp', d: 'February 2026 · Secunderabad' },
  { e: '🏥', t: 'Free Health Checkup', d: 'January 2026 · Warangal' },
  { e: '🌳', t: 'Tree Plantation Drive', d: 'World Environment Day 2025' },
  { e: '👩‍🏫', t: 'Women Skill Circle', d: 'Ongoing · Medchal' },
  { e: '🎓', t: 'PMKVY Certification', d: 'Quarterly · Hyderabad' },
];

export default function ImpactPage() {
  const [storyIdx, setStoryIdx] = useState(0);
  const total = STATE_DATA.reduce((a, s) => a + s.members, 0);

  return (
    <>
      <section className="page-hero">
        <div>
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <span>Our Impact</span>
          </div>
          <h1>Our <span>Impact</span></h1>
          <p>Ten years. 47 villages. 3,400+ members. 12,847 barters completed. Here&apos;s what the community built.</p>
        </div>
      </section>

      {/* LIVE COUNTERS */}
      <section className="impact-bg reveal">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-label">Live Numbers</div>
          <h2 className="section-title">Every Metric is <span>Real</span></h2>
        </div>
        <div className="counters-wrap">
          {[
            { icon: 'fa-exchange-alt', n: 12847, label: 'Barter Transactions' },
            { icon: 'fa-clock', n: 48300, label: 'Hours Donated' },
            { icon: 'fa-users', n: 3420, label: 'Members Enrolled' },
            { icon: 'fa-tree', n: 8200, label: 'Trees Planted' },
            { icon: 'fa-map-marker-alt', n: 47, label: 'Villages Touched' },
          ].map((c) => (
            <div key={c.label} className="counter-card">
              <div className="counter-icon-wrap"><i className={`fas ${c.icon}`}></i></div>
              <span className="counter-num" data-counter={c.n}>0</span>
              <div className="counter-lbl">{c.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* STATE DISTRIBUTION MAP */}
      <section className="section reveal" style={{ background: 'white' }}>
        <div className="section-header center">
          <div className="section-label">State-wise Distribution</div>
          <h2 className="section-title">Where Our <span>Members Are</span></h2>
          <p className="section-sub">Roots in Telangana &amp; AP. Growing across South India.</p>
        </div>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{ background: 'var(--off-white)', borderRadius: 'var(--radius-lg)', padding: '32px' }}>
            {STATE_DATA.map((s) => {
              const pct = Math.round((s.members / total) * 100);
              return (
                <div key={s.state} style={{ marginBottom: '18px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '6px' }}>
                    <strong style={{ color: 'var(--dark-green)' }}>
                      <i className="fas fa-map-marker-alt" style={{ color: s.color, marginRight: '8px' }}></i>{s.state}
                    </strong>
                    <span style={{ color: 'var(--gray)' }}>
                      <strong style={{ color: s.color }}>{s.members.toLocaleString('en-IN')}</strong> members · {pct}%
                    </span>
                  </div>
                  <div style={{ background: 'var(--light-gray)', borderRadius: '50px', height: '12px', overflow: 'hidden' }}>
                    <div style={{ background: s.color, height: '100%', width: `${pct}%`, borderRadius: '50px', transition: 'width 0.6s ease' }}></div>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '13px', color: 'var(--gray)' }}>
            Map visualisation with pin markers coming soon — for now, a district-level breakdown above.
          </div>
        </div>
      </section>

      {/* MONTHLY PROGRESS */}
      <section className="section reveal" style={{ background: 'var(--mint)' }}>
        <div className="section-header center">
          <div className="section-label">Growth Trajectory</div>
          <h2 className="section-title">Month-on-Month <span>Progress</span></h2>
          <p className="section-sub">Barters, new members, and BC activity — rolling 6-month view.</p>
        </div>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '32px', boxShadow: 'var(--shadow)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', height: '240px', gap: '12px', paddingBottom: '16px', borderBottom: '2px solid var(--light-gray)' }}>
              {[
                { m: 'Nov', barters: 120, members: 180 },
                { m: 'Dec', barters: 185, members: 240 },
                { m: 'Jan', barters: 240, members: 310 },
                { m: 'Feb', barters: 305, members: 395 },
                { m: 'Mar', barters: 410, members: 485 },
                { m: 'Apr', barters: 520, members: 580 },
              ].map((x) => {
                const bH = (x.barters / 600) * 200;
                const mH = (x.members / 600) * 200;
                return (
                  <div key={x.m} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                    <div style={{ display: 'flex', gap: '4px', alignItems: 'flex-end', height: '200px' }}>
                      <div title={`Barters: ${x.barters}`} style={{ width: '18px', background: 'var(--green)', height: `${bH}px`, borderRadius: '4px 4px 0 0' }} />
                      <div title={`New members: ${x.members}`} style={{ width: '18px', background: 'var(--amber)', height: `${mH}px`, borderRadius: '4px 4px 0 0' }} />
                    </div>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--dark-green)' }}>{x.m}</div>
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', marginTop: '16px', fontSize: '13px' }}>
              <span><span style={{ display: 'inline-block', width: '14px', height: '14px', background: 'var(--green)', borderRadius: '3px', marginRight: '6px', verticalAlign: 'middle' }}></span>Barters Completed</span>
              <span><span style={{ display: 'inline-block', width: '14px', height: '14px', background: 'var(--amber)', borderRadius: '3px', marginRight: '6px', verticalAlign: 'middle' }}></span>New Members Joined</span>
            </div>
          </div>
        </div>
      </section>

      {/* SUCCESS STORIES */}
      <section className="section reveal" style={{ background: 'white' }}>
        <div className="section-header center">
          <div className="section-label">Member Testimonials</div>
          <h2 className="section-title">Real Stories, <span>Real Change</span></h2>
        </div>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{ background: 'var(--off-white)', borderRadius: 'var(--radius-lg)', padding: '48px', boxShadow: 'var(--shadow)', textAlign: 'center', minHeight: '280px' }}>
            <div className="quote-mark" style={{ fontSize: '72px', color: 'var(--green)', opacity: 0.2 }}>&ldquo;</div>
            <p style={{ fontSize: '19px', lineHeight: 1.7, fontStyle: 'italic', color: 'var(--dark)', marginBottom: '24px', maxWidth: '700px', margin: '0 auto 24px' }}>
              {TESTIMONIALS[storyIdx].text}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }}>
              <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'var(--mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>
                {TESTIMONIALS[storyIdx].avatar}
              </div>
              <div style={{ textAlign: 'left' }}>
                <div className="stars" style={{ color: 'var(--amber)', fontSize: '14px' }}>★★★★★</div>
                <div style={{ fontWeight: 700, color: 'var(--dark-green)' }}>{TESTIMONIALS[storyIdx].name}</div>
                <div style={{ fontSize: '13px', color: 'var(--gray)' }}>{TESTIMONIALS[storyIdx].role}</div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '24px' }}>
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setStoryIdx(i)}
                aria-label={`Story ${i + 1}`}
                style={{
                  width: storyIdx === i ? '36px' : '12px',
                  height: '12px',
                  borderRadius: '50px',
                  background: storyIdx === i ? 'var(--green)' : 'var(--light-gray)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO GALLERY */}
      <section className="section reveal" style={{ background: 'var(--off-white)' }}>
        <div className="section-header center">
          <div className="section-label">Moments</div>
          <h2 className="section-title">Community <span>Gallery</span></h2>
          <p className="section-sub">Barter Melas, Yoga Camps, Health Camps, Tree Plantations — the work happens on the ground.</p>
        </div>
        <div className="grid-3" style={{ maxWidth: '1000px', margin: '0 auto', gap: '20px' }}>
          {GALLERY.map((g) => (
            <div key={g.t} style={{ background: 'white', borderRadius: 'var(--radius)', overflow: 'hidden', boxShadow: 'var(--shadow)', transition: 'transform 0.25s' }} className="card">
              <div style={{ height: '180px', background: 'linear-gradient(135deg,var(--dark-green),#1a7a57)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '72px' }}>
                {g.e}
              </div>
              <div style={{ padding: '18px' }}>
                <div style={{ fontFamily: 'Poppins', fontWeight: 700, color: 'var(--dark-green)', marginBottom: '4px' }}>{g.t}</div>
                <div style={{ fontSize: '13px', color: 'var(--gray)' }}>{g.d}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MEDIA COVERAGE */}
      <section className="section reveal" style={{ background: 'white' }}>
        <div className="section-header center">
          <div className="section-label">Press &amp; Media</div>
          <h2 className="section-title">As Seen <span>In</span></h2>
        </div>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{ display: 'grid', gap: '14px' }}>
            {MEDIA.map((m, i) => (
              <a
                key={i}
                href="#"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                  background: 'var(--off-white)',
                  borderRadius: 'var(--radius)',
                  padding: '20px 24px',
                  textDecoration: 'none',
                  transition: 'transform 0.25s, box-shadow 0.25s',
                  borderLeft: '4px solid var(--amber)',
                }}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: 'var(--mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }}>
                  {m.type === 'TV' ? '📺' : m.type === 'Newspaper' ? '📰' : '🌐'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'Poppins', fontSize: '12px', fontWeight: 800, letterSpacing: '1px', color: 'var(--amber)', textTransform: 'uppercase' }}>
                    {m.outlet} · {m.date}
                  </div>
                  <div style={{ color: 'var(--dark-green)', fontWeight: 700, marginTop: '4px' }}>{m.title}</div>
                </div>
                <i className="fas fa-arrow-right" style={{ color: 'var(--gray)' }}></i>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ANNUAL REPORT */}
      <section className="section reveal" style={{ background: 'var(--dark-green)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ background: 'linear-gradient(135deg,rgba(245,166,35,0.12),rgba(29,158,117,0.12))', borderRadius: 'var(--radius-lg)', padding: '48px', textAlign: 'center', border: '1px solid rgba(245,166,35,0.3)' }}>
            <div style={{ fontSize: '56px', marginBottom: '16px' }}>📊</div>
            <h2 style={{ color: 'white', fontSize: '26px', marginBottom: '10px' }}>Annual Impact Report 2025–26</h2>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '15px', marginBottom: '28px' }}>
              Full audit trail. Every barter. Every rupee of CSR. Every green initiative. Transparent &amp; downloadable.
            </p>
            <a href="#" className="btn btn-primary btn-lg">
              <i className="fas fa-file-pdf"></i> Download Report (PDF, 4.2 MB)
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 5%', background: 'linear-gradient(135deg,var(--green),var(--dark-green))', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(28px,4vw,46px)', color: 'white', fontWeight: 900, marginBottom: '14px' }}>
          Add Your Story to <span style={{ color: 'var(--amber)' }}>This List.</span>
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '18px', marginBottom: '36px' }}>
          Join bNg. Contribute. Become one of the numbers on this page.
        </p>
        <Link href="/join" className="btn btn-primary btn-lg">
          <i className="fas fa-user-plus"></i> Join Free
        </Link>
      </section>
    </>
  );
}
