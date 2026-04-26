import Link from 'next/link';

export const metadata = {
  title: 'About bNg — Barter & Green Foundation | Since 2016, Hyderabad',
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div>
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <span>About bNg</span>
          </div>
          <h1>About <span>bNg</span></h1>
          <p>A decade of community barter — giving back dignity, creating self-reliant communities across India.</p>
        </div>
      </section>

      {/* MISSION */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '60px', alignItems: 'center', maxWidth: '1000px', margin: '0 auto' }}>
            <div className="reveal">
              <div className="section-label">Who We Are</div>
              <h2 className="section-title">India&apos;s First <span>Community Barter Economy</span> NGO</h2>
              <p style={{ color: 'var(--gray)', marginBottom: '16px' }}>
                Founded in 2016 in Hyderabad, Telangana, the <strong>Barter &amp; Green Foundation (bNg)</strong>{' '}
                was born from a simple belief: every person has something valuable to offer, and no one
                should need money to access the basics of a dignified life.
              </p>
              <p style={{ color: 'var(--gray)', marginBottom: '24px' }}>
                We created a cashless, community-powered economy where <strong>time, skills, and goods</strong>{' '}
                are the currency. Through our Barter Credit (BC) system — 1 BC = ₹200 community value — members
                contribute and receive without a single rupee changing hands.
              </p>
              <div className="grid-2" style={{ gap: '16px' }}>
                <div style={{ background: 'var(--mint)', padding: '16px', borderRadius: '10px', textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Poppins', fontSize: '28px', fontWeight: 900, color: 'var(--dark-green)' }}>2016</div>
                  <div style={{ fontSize: '13px', color: 'var(--gray)' }}>Founded in Hyderabad</div>
                </div>
                <div style={{ background: 'var(--mint)', padding: '16px', borderRadius: '10px', textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Poppins', fontSize: '28px', fontWeight: 900, color: 'var(--dark-green)' }}>3,420+</div>
                  <div style={{ fontSize: '13px', color: 'var(--gray)' }}>Members Across India</div>
                </div>
              </div>
            </div>
            <div className="reveal" style={{ background: 'linear-gradient(135deg,var(--dark-green),#1a7a57)', borderRadius: 'var(--radius-lg)', padding: '36px', color: 'white' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🌱</div>
              <h3 style={{ fontSize: '22px', color: 'var(--amber)', marginBottom: '12px' }}>Our Core Mission</h3>
              <p style={{ opacity: 0.85, marginBottom: '16px' }}>
                To build a cashless, self-reliant community economy where every citizen — regardless of
                background or wealth — can contribute their time and skills, earn Barter Credits, and access essentials
                for a green and dignified life.
              </p>
              <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '8px', padding: '14px', fontSize: '14px', opacity: 0.8 }}>
                <strong style={{ color: 'var(--amber)' }}>Niswardhatha (నిస్వార్థత)</strong>
                <br />
                Selfless service is the cornerstone of everything we do at bNg.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="section" style={{ background: 'var(--off-white)' }}>
        <div className="container">
          <div className="section-header center reveal">
            <div className="section-label">Leadership</div>
            <h2 className="section-title">Meet the <span>Founder</span></h2>
          </div>
          <div className="founder-card reveal">
            <div className="founder-img">👩</div>
            <div>
              <div className="founder-name">Smt. Seetha Nettem</div>
              <div className="founder-title">Secretary &amp; Co-Founder — bNg Barter &amp; Green Foundation</div>
              <div className="founder-quote">
                &quot;Every woman has a skill. Every skill has a value. bNg turns that value into a life.&quot;
              </div>
              <p style={{ fontSize: '14px', color: 'var(--gray)' }}>
                A women&apos;s community leader and social entrepreneur from Hyderabad, Smt. Seetha Nettem
                co-founded bNg in 2016 with a conviction that India&apos;s women need not wait for charity —
                they need a system that recognises and rewards what they already do. Under her leadership,
                bNg has grown into a registered NGO with members across Telangana, AP, and beyond.
              </p>
              <div style={{ display: 'flex', gap: '12px', marginTop: '16px', flexWrap: 'wrap' }}>
                <span className="badge badge-green"><i className="fas fa-shield-alt"></i> Co-Founder</span>
                <span className="badge badge-amber"><i className="fas fa-star"></i> Women&apos;s Empowerment Leader</span>
                <span className="badge badge-green"><i className="fas fa-award"></i> Secretary, NGO Reg. 869/2016</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NARI SHAKTI LEADERSHIP */}
      <section className="section" style={{ background: 'linear-gradient(135deg, #FDEDF9 0%, #F5E6F0 100%)' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="section-header center reveal">
            <div className="section-label" style={{ color: '#c2185b' }}>नारी शक्ति · Nari Shakti</div>
            <h2 className="section-title">Why Women <span style={{ color: '#c2185b' }}>Lead bNg</span></h2>
          </div>
          <div className="reveal" style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '40px', boxShadow: 'var(--shadow)' }}>
            <p style={{ color: 'var(--gray)', fontSize: '15px', lineHeight: 1.8, marginBottom: '18px' }}>
              The founding team chose women-first governance because women in India have always been the
              primary builders of community — from anganwadi workers to ASHA workers to SHG leaders. They
              were already running the invisible infrastructure of every village. bNg simply made that
              infrastructure visible and economically valued.
            </p>
            <p style={{ color: 'var(--gray)', fontSize: '15px', lineHeight: 1.8, marginBottom: '18px' }}>
              In practice, this means the <strong>We Five 3-of-5 rule</strong>: in every chapter&apos;s
              5-member governance council, a minimum of 3 positions are held by women. Not as a quota — as
              a foundation. A chapter cannot be formed without women in its founding We Five.
            </p>
            <p style={{ color: 'var(--gray)', fontSize: '15px', lineHeight: 1.8, marginBottom: '24px' }}>
              The proof is in promotion: 27 women members have reached Platinum Green Rating tier — the
              highest contribution level in the system. Many started as homemakers listing pickle recipes
              for 2 BC and grew into chapter Seva Adhyakshas mentoring dozens of new women members.
            </p>
            <div style={{ background: 'linear-gradient(135deg, #FDEDF9, #F5E6F0)', borderRadius: 'var(--radius)', padding: '20px', borderLeft: '4px solid #c2185b' }}>
              <div style={{ fontFamily: 'Poppins', fontSize: '13px', fontWeight: 800, color: '#c2185b', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '8px' }}>
                🌸 Nari Shakti Pledge
              </div>
              <p style={{ color: 'var(--dark)', fontSize: '15px', lineHeight: 1.7, margin: 0, fontStyle: 'italic' }}>
                bNg pledges that no chapter will be formed without women in the founding We Five. No Barter
                Mela will be held without women&apos;s leadership in the organising committee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div className="section-header center reveal">
            <div className="section-label">Our Journey</div>
            <h2 className="section-title">A Decade of <span>Community Impact</span></h2>
          </div>
          <div className="timeline reveal">
            {[
              { dot: '🌱', year: '2016', title: 'bNg Founded', desc: 'Registered as NGO (No. 869/2016). First 25 members in Punjagutta, Hyderabad. First Barter Mela conducted.' },
              { dot: '🤝', year: '2018', title: 'Barter Credit System Launched', desc: 'Introduced the formal BC system. 1 BC = ₹200. First 100 exchanges logged. Green Rating introduced.' },
              { dot: '🌾', year: '2020', title: 'Rural Expansion & COVID Relief', desc: 'Expanded to 12 districts. During COVID, bNg facilitated essential goods exchange when cash was scarce. 500+ families supported.' },
              { dot: '☀️', year: '2022', title: 'Green Energy Integration', desc: 'Solar panels and EV cycles added to the BC redemption catalogue. Partnered with PM Suryaghar scheme facilitators.' },
              { dot: '💻', year: '2024', title: 'Digital Platform & AI Matching', desc: 'Launched digital barter exchange. QR-based time logging. AI-powered barter matching. WhatsApp notifications.' },
              { dot: '🚀', year: '2026', title: '3,400+ Members & Growing', desc: '47 villages, 5 states, 12,847 barters completed. Targeting 50,000 members by 2028.' },
            ].map((t) => (
              <div key={t.year} className="tl-item">
                <div className="tl-dot">{t.dot}</div>
                <div className="tl-content">
                  <div className="tl-year">{t.year}</div>
                  <div className="tl-title">{t.title}</div>
                  <div className="tl-desc">{t.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section" style={{ background: 'var(--mint)' }}>
        <div className="container">
          <div className="section-header center reveal">
            <div className="section-label">Our Values</div>
            <h2 className="section-title">What We <span>Stand For</span></h2>
          </div>
          <div className="grid-4 reveal" style={{ maxWidth: '1000px', margin: '0 auto' }}>
            {[
              { icon: '🕊️', title: 'Dignity', desc: 'No charity. No dependency. Pure exchange — every member contributes and receives as an equal.' },
              { icon: '🌱', title: 'Sustainability', desc: 'Every exchange encourages green living — solar, organic, zero-waste, EV mobility.' },
              { icon: '🇮🇳', title: 'Aatmanirbharta', desc: 'Self-reliance over dependence. We empower communities to meet their own needs.' },
              { icon: '🤝', title: 'Community', desc: 'We are stronger together. Every member\'s contribution makes the network more valuable for all.' },
            ].map((v) => (
              <div key={v.title} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <div className="value-title">{v.title}</div>
                <div className="value-desc">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUB-PAGES LINKS */}
      <section className="section" style={{ background: 'var(--off-white)' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div className="section-header center reveal">
            <div className="section-label">Go Deeper</div>
            <h2 className="section-title">How We&apos;re <span>Organised</span></h2>
          </div>
          <div className="grid-2 reveal" style={{ gap: '24px', maxWidth: '800px', margin: '0 auto' }}>
            <Link href="/about/five-wings" style={{ background: 'white', borderRadius: 'var(--radius)', padding: '32px', boxShadow: 'var(--shadow)', textDecoration: 'none', display: 'block', transition: 'transform 0.25s, box-shadow 0.25s' }} className="card">
              <div style={{ fontSize: '52px', marginBottom: '16px' }}>🪔</div>
              <h3 style={{ fontSize: '20px', color: 'var(--dark-green)', marginBottom: '8px' }}>The Five Panchatantra Wings →</h3>
              <p style={{ fontSize: '14px', color: 'var(--gray)', lineHeight: 1.6 }}>
                Aryabhatta, Karna, Chanakya, Vivekananda, Jai Bharat — the five organisational wings that run bNg.
              </p>
            </Link>
            <Link href="/about/we-five" style={{ background: 'white', borderRadius: 'var(--radius)', padding: '32px', boxShadow: 'var(--shadow)', textDecoration: 'none', display: 'block', transition: 'transform 0.25s, box-shadow 0.25s' }} className="card">
              <div style={{ fontSize: '52px', marginBottom: '16px' }}>👥</div>
              <h3 style={{ fontSize: '20px', color: 'var(--dark-green)', marginBottom: '8px' }}>The &quot;We Five&quot; Team →</h3>
              <p style={{ fontSize: '14px', color: 'var(--gray)', lineHeight: 1.6 }}>
                Every local chapter is run by a 5-member committee: Service, Barter, Adventure, Technology, Management.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 5%', background: 'linear-gradient(135deg,var(--green),var(--dark-green))', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(28px,4vw,48px)', color: 'white', fontWeight: 900, marginBottom: '16px' }}>
          Be Part of the <span style={{ color: 'var(--amber)' }}>Story</span>
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '18px', marginBottom: '36px' }}>
          Join 3,400+ members who are building India&apos;s alternative economy — one barter at a time.
        </p>
        <Link href="/join" className="btn btn-primary btn-lg">
          <i className="fas fa-user-plus"></i> Join bNg Free
        </Link>
      </section>
    </>
  );
}
