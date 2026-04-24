'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

const SCHEMES = [
  {
    color: '',
    emoji: '☀️',
    name: 'PM Suryaghar Muft Bijli Yojana',
    sub: 'Ministry of New & Renewable Energy',
    desc: 'Install rooftop solar panels and get free electricity up to 300 units/month. Subsidy up to ₹78,000. bNg guides you through the entire application process — from site survey to final approval.',
    benefits: ['Free 300 units/month', 'Up to ₹78,000 subsidy', 'Residential properties'],
    bcText: <>Earn <span>6 BC</span> for every successful application you help submit via bNg</>,
    elig: ['Homeowner', 'Aadhaar required'],
    cta: { icon: 'fa-file-alt', text: 'Apply via bNg' },
    howBng: 'Our trained volunteers walk you through the 4-step MNRE portal application, coordinate the site survey, and follow up with the DISCOM until your net meter is installed. Zero fees — we earn 6 BC per successful approval.',
    story: 'In March 2026, bNg helped 47 families in Medchal get rooftop solar installed — total subsidy claimed: ₹35 lakhs. None of them paid a single rupee to any agent.',
  },
  {
    color: 'amber',
    emoji: '🌊',
    name: 'PM Kusum Solar Pump Yojana',
    sub: 'Ministry of Agriculture & Farmer Welfare',
    desc: 'Solar-powered water pumps for farmers. Replace diesel pumps — reduce costs to zero. Subsidy of 60-90% of pump cost available for small and marginal farmers across India.',
    benefits: ['60–90% subsidy', '2–10 HP pumps', 'Farmers only'],
    bcText: <>Earn <span>8 BC</span> for facilitating farmer applications at village level</>,
    elig: ['Farmers', 'Land ownership docs'],
    cta: { icon: 'fa-file-alt', text: 'Apply via bNg' },
    howBng: 'Our agriculture-wing volunteers visit your farm, help compile land records and quotations, and submit the Component-B application on the Kusum portal. We track status until pump delivery.',
    story: 'Ramesh Gowda, a 2-acre farmer in Warangal, replaced his diesel pump with a 3 HP solar unit through bNg. Fuel cost went from ₹4,200/month to zero.',
  },
  {
    color: '',
    emoji: '🎓',
    name: 'Skill India / PMKVY 4.0',
    sub: 'Ministry of Skill Development & Entrepreneurship',
    desc: 'Free skill training in 700+ courses. Get industry-recognised certification. Join via bNg-associated training centres and earn BCs while you learn — and again when you train others.',
    benefits: ['700+ courses free', 'Govt. certificate', 'Stipend eligible'],
    bcText: <>Earn <span>5 BC</span> on certification + extra for training others</>,
    elig: ['Age 15–45', 'Aadhaar required'],
    cta: { icon: 'fa-search', text: 'Find Training' },
    howBng: 'We have partnered with 4 PMKVY-approved training centres in Hyderabad. bNg members get priority enrolment, free transport to centre, and a 5 BC bonus on certification.',
    story: 'Sunita, 22, completed the PMKVY Beauty & Wellness course through bNg. She now runs a home salon and earns ₹12,000/month — plus BC credits when she trains new bNg members.',
  },
  {
    color: 'purple',
    emoji: '⚔️',
    name: 'Agnisveer Veteran Connect',
    sub: 'Ministry of Defence',
    desc: 'Post-service career support for Agnisveer veterans. bNg connects veterans with skill training, barter opportunities, startup kits, and MSME registration support.',
    benefits: ['Career transition', 'Startup support', 'Community network'],
    bcText: <>Agnisveer members receive <span>10 BC welcome bonus</span> on verified registration</>,
    elig: ['Agnisveer veterans'],
    cta: { icon: 'fa-link', text: 'Join Waitlist' },
    howBng: 'Dedicated veteran onboarding, fast-tracked MSME registration assistance, access to exclusive startup kits, and mentorship from established members.',
    story: 'Coming soon — our first veteran cohort begins onboarding in Q3 2026.',
    comingSoon: true,
  },
  {
    color: '',
    emoji: '🏭',
    name: 'MSME Udyam Registration',
    sub: 'Ministry of Micro, Small & Medium Enterprises',
    desc: 'Register your micro-business under MSME and unlock subsidies, priority lending, government tender eligibility, and tax benefits. bNg assists at zero cost — no agent, no fee.',
    benefits: ['Priority bank loans', 'Govt. tender access', 'Tax benefits'],
    bcText: <>Earn <span>4 BC</span> for helping a small business get Udyam registered</>,
    elig: ['Any small business', 'Aadhaar + PAN'],
    cta: { icon: 'fa-file-alt', text: 'Register Free' },
    howBng: 'Our chapter Management leads help collect your documents (Aadhaar, PAN, business proof), register you on udyamregistration.gov.in, and download your Udyam certificate — usually within 2 business days.',
    story: 'Shop-owner Srinivas in Ameerpet got his Udyam certificate in 48 hours through bNg. Within a month, he had a ₹2 lakh priority-sector loan from SBI for inventory expansion.',
  },
  {
    color: 'amber',
    emoji: '🧹',
    name: 'Swachh Bharat + Make in India',
    sub: 'Multiple Ministries',
    desc: 'Earn BCs and Green Rating points by participating in Swachh Bharat drives and local Make-in-India manufacturing programs. bNg organises quarterly camps across Telangana and AP.',
    benefits: ['Green Rating points', 'BC rewards', 'Community recognition'],
    bcText: <>Earn <span>3 BC</span> + 15 Green Points per camp participation</>,
    elig: ['All members'],
    cta: { icon: 'fa-calendar', text: 'View Camps' },
    howBng: 'Quarterly Swachh Bharat community drives across every bNg chapter. QR check-in logs attendance automatically. Organic waste is composted and returned to members as free fertilizer.',
    story: 'bNg chapters organised 18 Swachh Bharat drives in 2025 — 340 kg of plastic collected, 2.1 tonnes of organic waste composted.',
  },
];

export default function SchemesPage() {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SCHEMES;
    return SCHEMES.filter((s) =>
      (s.name + ' ' + s.sub + ' ' + s.desc + ' ' + s.benefits.join(' ')).toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <>
      <section className="page-hero">
        <div>
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <span>Government Schemes</span>
          </div>
          <h1>Government <span>Schemes</span></h1>
          <p>bNg helps you apply for central &amp; state government schemes — free of charge. Earn Barter Credits for helping others apply too.</p>
        </div>
      </section>

      <div style={{ background: 'var(--amber)', padding: '16px 5%', textAlign: 'center' }}>
        <p style={{ fontWeight: 700, color: 'var(--dark)', fontSize: '15px' }}>
          <i className="fas fa-info-circle"></i> bNg provides free assistance for all government scheme applications. No fees. No middlemen. Just community service.
        </p>
      </div>

      <section className="section" style={{ background: 'var(--off-white)' }}>
        <div className="container">
          <div className="section-header center reveal">
            <div className="section-label">National Alignment</div>
            <h2 className="section-title">Schemes bNg <span>Facilitates</span></h2>
            <p className="section-sub">We help you access 6 major government programs. Earn BCs for every successful application you assist with.</p>
          </div>

          <div className="scheme-search reveal">
            <input
              type="text"
              placeholder="Search schemes: solar, skills, farmer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <i className="fas fa-search"></i>
          </div>

          <div className="grid-2 reveal" style={{ maxWidth: '1100px', margin: '0 auto', gap: '24px' }}>
            {filtered.map((s, i) => (
              <div key={i} className={`scheme-card-full ${s.color}`} style={{ position: 'relative' }}>
                {s.comingSoon && (
                  <div style={{ position: 'absolute', top: '14px', right: '14px', background: 'var(--amber)', color: 'var(--dark)', fontSize: '10px', fontWeight: 800, padding: '5px 12px', borderRadius: '50px', letterSpacing: '1px' }}>
                    COMING SOON
                  </div>
                )}
                <div className="sc-header">
                  <span className="sc-emoji">{s.emoji}</span>
                  <div>
                    <div className="sc-name">{s.name}</div>
                    <div className="sc-sub">{s.sub}</div>
                  </div>
                </div>
                <p className="sc-desc">{s.desc}</p>
                <div className="sc-benefits">
                  {s.benefits.map((b) => (
                    <span key={b} className="sc-benefit">{b}</span>
                  ))}
                </div>
                <div className="sc-bc">
                  <i className="fas fa-coins" style={{ color: 'var(--amber)' }}></i>
                  <span className="sc-bc-text">{s.bcText}</span>
                </div>

                {s.howBng && (
                  <div style={{ background: 'var(--off-white)', borderRadius: '8px', padding: '12px 14px', marginBottom: '12px', fontSize: '13px', color: 'var(--dark)' }}>
                    <div style={{ fontFamily: 'Poppins', fontSize: '11px', fontWeight: 800, color: 'var(--green)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>
                      How bNg Helps
                    </div>
                    {s.howBng}
                  </div>
                )}
                {s.story && (
                  <div style={{ background: 'rgba(29,158,117,0.07)', borderLeft: '3px solid var(--green)', padding: '10px 14px', marginBottom: '14px', fontSize: '13px', color: 'var(--gray)', fontStyle: 'italic' }}>
                    <strong style={{ color: 'var(--dark-green)', fontStyle: 'normal' }}>Success Story: </strong>
                    {s.story}
                  </div>
                )}

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                  {s.elig.map((e) => (
                    <span key={e} className="eligibility-tag"><i className="fas fa-check"></i> {e}</span>
                  ))}
                  <Link href="/join" className="btn btn-green btn-sm">
                    <i className={`fas ${s.cta.icon}`}></i> {s.cta.text}
                  </Link>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: 'var(--gray)' }}>
                No schemes match &quot;{search}&quot;
              </div>
            )}
          </div>
        </div>
      </section>

      {/* HOW WE HELP */}
      <section className="section" style={{ background: 'var(--dark-green)' }}>
        <div className="container">
          <div className="section-header center reveal">
            <div className="section-label" style={{ color: 'var(--amber)' }}>Our Process</div>
            <h2 className="section-title" style={{ color: 'white' }}>
              How bNg Helps You <span style={{ color: 'var(--amber)' }}>Apply</span>
            </h2>
          </div>
          <div className="grid-4 reveal" style={{ maxWidth: '1000px', margin: '0 auto' }}>
            {[
              { n: '1', t: 'Register Free', d: 'Join bNg. Get your member ID and BC wallet.', bg: 'var(--green)', fc: 'white' },
              { n: '2', t: 'Select Scheme', d: 'Tell us which scheme you want to apply for.', bg: 'var(--green)', fc: 'white' },
              { n: '3', t: 'We Guide You', d: 'Our volunteers help with documents and submission.', bg: 'var(--green)', fc: 'white' },
              { n: '✓', t: 'Earn BCs', d: 'Get credited on successful application approval.', bg: 'var(--amber)', fc: 'var(--dark)' },
            ].map((x) => (
              <div key={x.t} style={{ textAlign: 'center', padding: '24px' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: x.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: '22px', color: x.fc }}>
                  {x.n}
                </div>
                <h3 style={{ color: 'var(--amber)', fontSize: '16px', marginBottom: '8px' }}>{x.t}</h3>
                <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '13px' }}>{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 5%', background: 'linear-gradient(135deg,var(--green),var(--dark-green))', textAlign: 'center' }}>
        <h2 style={{ color: 'white', fontSize: 'clamp(28px,4vw,46px)', fontWeight: 900, marginBottom: '14px' }}>
          Need Help Applying for a Scheme?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '18px', marginBottom: '36px' }}>
          Register as a bNg member and our volunteers will guide you for free.
        </p>
        <Link href="/join" className="btn btn-primary btn-lg">
          <i className="fas fa-user-plus"></i> Join bNg &amp; Apply Free
        </Link>
      </section>
    </>
  );
}
