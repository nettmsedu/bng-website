import Link from 'next/link';

export const metadata = {
  title: 'bNg — Give Time. Earn Value. Change India. | Barter & Green Foundation',
};

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero-home">
        <div>
          <div className="hero-badge">
            <i className="fas fa-leaf"></i> India&apos;s First Community Barter Economy NGO
          </div>
          <div className="hero-hindi">
            Seva Nahi, Sadla Nahi — Sirf Exchange!
          </div>
          <h1>
            Give Time.
            <br />
            <span className="accent">Earn Value.</span>
            <br />
            Change India.
          </h1>
          <p className="hero-sub">
            Contribute your skills, time &amp; unused goods. Earn Barter Credits. Redeem for Solar Panels,
            EV Cycles &amp; more. No money. Pure dignity of work.
          </p>
          <div className="hero-btns">
            <Link href="/join" className="btn btn-primary btn-lg">
              <i className="fas fa-rocket"></i> Join the Movement
            </Link>
            <Link href="/how-it-works" className="btn btn-outline-white btn-lg">
              <i className="fas fa-play-circle"></i> How It Works
            </Link>
          </div>
          <div className="hero-trust">
            <div className="trust-pill"><i className="fas fa-check-circle"></i> NGO Reg. 869/2016</div>
            <div className="trust-sep"></div>
            <div className="trust-pill"><i className="fas fa-check-circle"></i> Women-Led</div>
            <div className="trust-sep"></div>
            <div className="trust-pill"><i className="fas fa-check-circle"></i> Since 2016</div>
            <div className="trust-sep"></div>
            <div className="trust-pill"><i className="fas fa-check-circle"></i> Zero Cash Required</div>
          </div>
        </div>
        <div className="hero-scroll">
          Scroll Down<i className="fas fa-chevron-down"></i>
        </div>
      </section>

      {/* IMPACT COUNTERS */}
      <section className="impact-bg reveal">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-label">Live Impact</div>
          <h2 className="section-title">Numbers That <span>Speak</span></h2>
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

      {/* HOW IT WORKS */}
      <section className="section reveal" style={{ background: 'var(--off-white)' }}>
        <div className="section-header center">
          <div className="section-label">The bNg Way</div>
          <h2 className="section-title">How <span>bNg Works</span></h2>
          <p className="section-sub">Three simple steps. No money. No dependency. Only contribution and dignity.</p>
        </div>
        <div className="steps-wrap">
          <div className="step-box">
            <div className="step-num">1</div>
            <span className="step-emoji">⏰</span>
            <h3>Donate Time or Skill</h3>
            <p>Teach, repair, farm, code, cook — contribute 2+ hours/month to community activities. QR scan logs your session instantly.</p>
          </div>
          <div className="step-box">
            <div className="step-num">2</div>
            <span className="step-emoji">🪙</span>
            <h3>Earn Barter Credits</h3>
            <p>Every contribution earns Barter Credits. 1 BC = ₹200 value. Credits grow with your Green Rating and network activity.</p>
          </div>
          <div className="step-box">
            <div className="step-num">3</div>
            <span className="step-emoji">☀️</span>
            <h3>Redeem Real Value</h3>
            <p>Exchange BCs for Solar Panels, EV Cycles, Organic Kits &amp; Startup Kits. No money ever changes hands. Pure dignity.</p>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link href="/how-it-works" className="btn btn-outline">
            Learn the Full System <i className="fas fa-arrow-right"></i>
          </Link>
        </div>
      </section>

      {/* BARTER LISTINGS */}
      <section className="listings-dark reveal">
        <div className="container">
          <div className="section-header center" style={{ marginBottom: '40px' }}>
            <div className="section-label" style={{ color: 'var(--amber)' }}>Live Exchange</div>
            <h2 className="section-title" style={{ color: 'white' }}>
              Active Barter <span style={{ color: 'var(--amber)' }}>Listings</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '16px', maxWidth: '500px', margin: '0 auto' }}>
              Real exchanges happening right now across India. Join and start trading.
            </p>
          </div>
          <div className="grid-3" style={{ maxWidth: '1000px', margin: '0 auto' }}>
            {[
              { tagA: '🔧 Offering', tagB: '🌾 Needs', title: 'Expert Cycle Repair', need: 'Needs: Rice / vegetables (5 kg)', loc: 'Ameerpet, Hyd', bc: '3 BC' },
              { tagA: '📚 Offering', tagB: '💻 Needs', title: 'Math Tuition (Class 10)', need: 'Needs: Laptop repair / IT help', loc: 'Kukatpally, Hyd', bc: '5 BC' },
              { tagA: '🥦 Offering', tagB: '🪡 Needs', title: 'Organic Vegetables (Weekly)', need: 'Needs: Tailoring / stitching work', loc: 'Medchal, TG', bc: '4 BC' },
            ].map((l) => (
              <div key={l.title} className="listing-dark-card">
                <div className="listing-tags">
                  <span className="tag-offer-dark">{l.tagA}</span>
                  <span className="tag-need-dark">{l.tagB}</span>
                </div>
                <div className="listing-dark-title">{l.title}</div>
                <div className="listing-dark-need">{l.need}</div>
                <div className="listing-dark-footer">
                  <div className="listing-dark-loc"><i className="fas fa-map-marker-alt"></i> {l.loc}</div>
                  <span className="listing-bc">{l.bc}</span>
                </div>
                <Link href="/join" className="btn btn-green" style={{ width: '100%', justifyContent: 'center' }}>
                  <i className="fas fa-handshake"></i> I&apos;m Interested
                </Link>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link href="/barter-exchange" className="btn btn-primary">
              <i className="fas fa-store"></i> Browse All Listings
            </Link>
          </div>
        </div>
      </section>

      {/* FIVE WINGS */}
      <section className="section reveal" style={{ background: 'white' }}>
        <div className="section-header center">
          <div className="section-label">Our Structure</div>
          <h2 className="section-title">The Five <span>Panchatantra Wings</span></h2>
        </div>
        <div className="grid-5" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {[
            { e: '🤖', n: 'Aryabhatta', s: 'AI & Technology', d: 'Digital platform, AI barter matching, Vighnana Vahini' },
            { e: '🤝', n: 'Karna', s: 'Barter Exchange', d: 'Physical & digital barter, Barter Melas, BC management' },
            { e: '📊', n: 'Chanakya', s: 'Economics', d: 'PPPP funding, CSR partnerships, scheme facilitation' },
            { e: '🌟', n: 'Vivekananda', s: 'Youth & Energy', d: 'Youth volunteers, skill dev, Agnisveer connect' },
            { e: '🇮🇳', n: 'Jai Bharat', s: 'Seva & Service', d: 'Medical camps, tree plantation, Gram Swaraj, disaster mgmt' },
          ].map((w) => (
            <div key={w.n} className="wing-card">
              <span className="wing-emoji">{w.e}</span>
              <div className="wing-name">{w.n}</div>
              <div className="wing-sub">{w.s}</div>
              <div className="wing-desc">{w.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* GREEN RATING */}
      <section className="section reveal" style={{ background: 'var(--mint)' }}>
        <div className="section-header center">
          <div className="section-label">Gamification</div>
          <h2 className="section-title">The <span>Green Rating</span> System</h2>
          <p className="section-sub">Earn points for every contribution. Rise through tiers. Unlock better rewards and privileges.</p>
        </div>
        <div className="tier-grid">
          {[
            { cls: 'bronze', e: '🥉', n: 'Bronze', p: '0 – 50 Points', b: '+0 BC/month', perks: ['BC Wallet Active', 'Basic Listings', 'Community Access'] },
            { cls: 'silver', e: '🥈', n: 'Silver', p: '51 – 150 Points', b: '+2 BC/month', perks: ['Priority Matching', 'Downloadable Badge', 'All Bronze Perks'] },
            { cls: 'gold', e: '🥇', n: 'Gold', p: '151 – 300 Points', b: '+5 BC/month', perks: ['Leaderboard Featured', 'Solar Kit Eligible', 'All Silver Perks'] },
            { cls: 'plat', e: '💎', n: 'Platinum', p: '300+ Points', b: '+10 BC/month', perks: ['Community Leader', 'EV Cycle Eligible', 'Media Feature'] },
          ].map((t) => (
            <div key={t.n} className={`tier-box ${t.cls}`}>
              <span className="tier-emoji">{t.e}</span>
              <div className="tier-name">{t.n}</div>
              <div className="tier-pts">{t.p}</div>
              <div className="tier-bonus">{t.b}</div>
              <ul className="tier-perks">
                {t.perks.map((p) => (
                  <li key={p}><i className="fas fa-check"></i>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* MEMBER SUCCESS STORY VIDEO */}
      <section className="section reveal" style={{ background: 'var(--dark-green)', padding: '0' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '64px 5%' }}>
          <div className="section-header center" style={{ marginBottom: '32px' }}>
            <div className="section-label" style={{ color: 'var(--amber)' }}>Real Member Story</div>
            <h2 className="section-title" style={{ color: 'white' }}>
              Meet Raju. He Got Solar — <span style={{ color: 'var(--amber)' }}>No Money.</span>
            </h2>
          </div>
          <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Raju — A bNg Member Story"
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <blockquote style={{ padding: '28px 0 0', color: 'white', fontStyle: 'italic', fontSize: '20px', textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
            &quot;I repaired 20 cycles. I got solar lighting for my home. No money changed hands.&quot;
            <footer style={{ marginTop: '12px', fontSize: '14px', color: 'var(--amber)', fontStyle: 'normal', fontWeight: 700 }}>
              — Raju, Farmer, Krishna District
            </footer>
          </blockquote>
          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <Link href="/impact" className="btn btn-primary">
              <i className="fas fa-heart"></i> Read More Stories
            </Link>
          </div>
        </div>
      </section>

      {/* CAUSES STRIP */}
      <section className="section reveal" style={{ background: 'white' }}>
        <div className="section-header center">
          <div className="section-label">Our Causes</div>
          <h2 className="section-title">Where Your <span>Time Goes</span></h2>
          <p className="section-sub">Every contribution supports one of these six community causes.</p>
        </div>
        <div className="grid-3" style={{ maxWidth: '1000px', margin: '0 auto', gap: '20px' }}>
          {[
            { e: '☀️', t: 'Green Energy', bg: '#FFF7E6', desc: 'Solar panels, EV cycles, clean power for rural India', slug: 'green-energy' },
            { e: '👩', t: 'Women Empowerment', bg: '#FFE6F0', desc: 'Skill training, self-reliance, leadership for women', slug: 'women' },
            { e: '🏭', t: 'Rural Startups', bg: '#E6F7F0', desc: 'MSME seed kits, mentorship, market access', slug: 'startups' },
            { e: '🌳', t: 'Tree Plantation', bg: '#E1F5EE', desc: 'Community reforestation, 8,200+ trees planted', slug: 'trees' },
            { e: '🏥', t: 'Healthcare Camps', bg: '#FFE6E6', desc: 'Free checkup camps, medicine distribution', slug: 'health' },
            { e: '🚨', t: 'Disaster Management', bg: '#F0E6FF', desc: 'Community-first relief, volunteer mobilisation', slug: 'disaster' },
          ].map((c) => (
            <Link
              key={c.t}
              href={`/causes#${c.slug}`}
              style={{ background: c.bg, borderRadius: 'var(--radius)', padding: '28px 22px', textAlign: 'center', textDecoration: 'none', transition: 'transform 0.25s ease, box-shadow 0.25s ease', display: 'block' }}
              className="cause-tile"
            >
              <div style={{ fontSize: '44px', marginBottom: '10px' }}>{c.e}</div>
              <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '17px', color: 'var(--dark-green)', marginBottom: '6px' }}>{c.t}</div>
              <div style={{ fontSize: '13px', color: 'var(--gray)', lineHeight: 1.5 }}>{c.desc}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* GOVT BANNER */}
      <div className="govt-banner">
        <p>bNg is proudly aligned with India&apos;s national development vision</p>
        <div className="govt-tags">
          <span className="govt-tag">🇮🇳 Aatmanirbhar Bharat</span>
          <span className="govt-tag">🎓 Skill India</span>
          <span className="govt-tag">☀️ PM Suryaghar</span>
          <span className="govt-tag">🧹 Swachh Bharat</span>
          <span className="govt-tag">🏭 Make In India</span>
          <span className="govt-tag">🌾 Gram Swaraj</span>
        </div>
      </div>

      {/* JOIN CTA */}
      <section className="join-cta reveal">
        <h2>
          Your time is worth <span>₹400/month.</span>
          <br />
          Start earning it today.
        </h2>
        <p>No money required. No commitments. Only contribution.</p>
        <div className="join-feats">
          <div className="join-feat"><i className="fas fa-check-circle"></i> Free Registration</div>
          <div className="join-feat"><i className="fas fa-check-circle"></i> Instant BC Wallet</div>
          <div className="join-feat"><i className="fas fa-check-circle"></i> WhatsApp Support</div>
          <div className="join-feat"><i className="fas fa-check-circle"></i> Redeem Real Products</div>
        </div>
        <Link href="/join" className="btn btn-primary btn-lg">
          <i className="fas fa-user-plus"></i> Register Free — Takes 2 Minutes
        </Link>
        <p style={{ marginTop: '18px', fontSize: '14px', opacity: 0.7 }}>
          Already a member?{' '}
          <Link href="/dashboard" style={{ color: 'var(--amber)', fontWeight: 700 }}>
            Login to Dashboard →
          </Link>
        </p>
      </section>
    </>
  );
}
