import Link from 'next/link';

export const metadata = {
  title: 'The We Five Team Model — About bNg',
  description: 'Every local bNg chapter is run by a 5-member core committee: Service, Barter, Adventure, Technology, Management.',
};

const ROLES = [
  {
    role: 'Service',
    emoji: '🤲',
    owns: 'Runs all community service activities at the chapter: health camps, tree plantation, elder care, cleanliness drives.',
    accent: '#ef4444',
  },
  {
    role: 'Barter',
    emoji: '🔄',
    owns: 'Coordinates the local Barter Mela, moderates online listings from the chapter, resolves member disputes.',
    accent: 'var(--amber)',
  },
  {
    role: 'Adventure',
    emoji: '🏕️',
    owns: 'Plans youth camps, yoga retreats, sports events, outdoor community-building activities.',
    accent: '#0ea5e9',
  },
  {
    role: 'Technology',
    emoji: '💻',
    owns: 'Onboards new members to the app, runs QR check-ins at camps, trains members on the BC wallet &amp; dashboard.',
    accent: 'var(--green)',
  },
  {
    role: 'Management',
    emoji: '📋',
    owns: 'Chapter admin: budgets, inventory, reporting, liaison with the bNg central team &amp; local authorities.',
    accent: '#7c3aed',
  },
];

export default function WeFivePage() {
  return (
    <>
      <section className="page-hero">
        <div>
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <Link href="/about">About</Link>
            <i className="fas fa-chevron-right"></i>
            <span>We Five</span>
          </div>
          <h1>The <span>&quot;We Five&quot;</span> Model</h1>
          <p>Every bNg chapter is run by five members. Five roles. Five accountabilities. A complete mini-team for every village &amp; neighbourhood.</p>
        </div>
      </section>

      {/* INTRO */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <div className="section-label">What is We Five?</div>
          <h2 className="section-title">Five People. <span>One Community.</span></h2>
          <p style={{ color: 'var(--gray)', fontSize: '16px', marginBottom: '20px', lineHeight: 1.7 }}>
            bNg doesn&apos;t centralise everything in Hyderabad. Every chapter — whether it&apos;s Ameerpet, Medchal, or a village in Warangal district — is run by its own five-member core committee. This keeps decisions local, accountability visible, and trust high.
          </p>
          <p style={{ color: 'var(--gray)', fontSize: '16px', lineHeight: 1.7 }}>
            <strong>Note:</strong> We Five is different from the Panchatantra Wings. The Wings are org-wide functions; We Five is the local chapter&apos;s operating team. A chapter&apos;s Technology member may work with the Aryabhatta Wing centrally, for example.
          </p>
        </div>
      </section>

      {/* ROLES */}
      <section className="section" style={{ background: 'var(--off-white)' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div className="section-header center reveal">
            <div className="section-label">The Five Roles</div>
            <h2 className="section-title">Each Chapter&apos;s <span>Operating Team</span></h2>
          </div>
          <div className="grid-2 reveal" style={{ gap: '20px' }}>
            {ROLES.map((r) => (
              <div
                key={r.role}
                style={{ background: 'white', borderRadius: 'var(--radius)', padding: '28px', boxShadow: 'var(--shadow)', borderTop: `4px solid ${r.accent}`, display: 'flex', gap: '18px' }}
              >
                <div style={{ fontSize: '44px', flexShrink: 0 }}>{r.emoji}</div>
                <div>
                  <h3 style={{ fontSize: '20px', color: r.accent, marginBottom: '8px' }}>{r.role}</h3>
                  <p style={{ fontSize: '14px', color: 'var(--gray)', lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: r.owns }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY IT WORKS */}
      <section className="section" style={{ background: 'var(--mint)' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="section-header center reveal">
            <div className="section-label">Why It Works</div>
            <h2 className="section-title">Small Teams, <span>Real Ownership</span></h2>
          </div>
          <div className="grid-3 reveal" style={{ gap: '18px' }}>
            {[
              { e: '🎯', t: 'Clear Accountability', d: 'No ambiguity about who runs what. Five people, five clearly-named roles.' },
              { e: '⚡', t: 'Fast Decisions', d: 'A 5-person team can decide in an hour what bureaucracy takes weeks.' },
              { e: '🤝', t: 'Local Trust', d: 'Chapter leads are from the same community — they know the members personally.' },
              { e: '📈', t: 'Easy to Scale', d: 'Every new village/neighbourhood just needs 5 committed people. We train, they run.' },
              { e: '🔁', t: 'Rotation Built-In', d: 'Chapter teams rotate every 2 years — prevents burnout &amp; power concentration.' },
              { e: '🧾', t: 'Transparent Reporting', d: 'Every chapter reports monthly to HQ. Reports are public to all members.' },
            ].map((x) => (
              <div key={x.t} style={{ background: 'white', borderRadius: 'var(--radius)', padding: '22px', textAlign: 'center', boxShadow: 'var(--shadow)' }}>
                <div style={{ fontSize: '36px', marginBottom: '10px' }}>{x.e}</div>
                <div style={{ fontFamily: 'Poppins', fontSize: '15px', fontWeight: 700, color: 'var(--dark-green)', marginBottom: '6px' }}>{x.t}</div>
                <div style={{ fontSize: '13px', color: 'var(--gray)', lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: x.d }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '72px 5%', background: 'linear-gradient(135deg,var(--green),var(--dark-green))', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(26px,4vw,42px)', color: 'white', fontWeight: 900, marginBottom: '12px' }}>
          Start a <span style={{ color: 'var(--amber)' }}>We Five</span> in Your Area
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '17px', marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px' }}>
          Got 4 friends who want to start a bNg chapter in your village or locality? Reach out — we&apos;ll train and support you.
        </p>
        <Link href="/contact" className="btn btn-primary btn-lg">
          <i className="fas fa-envelope"></i> Contact bNg HQ
        </Link>
      </section>
    </>
  );
}
