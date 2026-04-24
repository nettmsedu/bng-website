import Link from 'next/link';

export const metadata = {
  title: 'The Five Panchatantra Wings — About bNg',
  description: 'Aryabhatta, Karna, Chanakya, Vivekananda, Jai Bharat — the five organisational wings of bNg.',
};

const WINGS = [
  {
    emoji: '🤖',
    name: 'Aryabhatta',
    sub: 'AI &amp; Technology',
    mission: 'Build the digital spine of the barter economy.',
    owns: [
      'The bNg web platform and mobile apps',
      'AI-powered barter matching engine',
      'Vighnana Vahini — mobile solar-powered skill lab',
      'QR-based time donation tracking',
      'WhatsApp notification bots',
    ],
    accent: 'var(--green)',
  },
  {
    emoji: '🤝',
    name: 'Karna',
    sub: 'Barter Exchange',
    mission: 'Run the physical + digital barter marketplace.',
    owns: [
      'Barter Melas (community exchange events)',
      'Online Barter Exchange listings',
      'BC (Barter Credit) issuance &amp; redemption',
      'Match facilitation &amp; dispute resolution',
      'Redemption catalogue management',
    ],
    accent: 'var(--amber)',
  },
  {
    emoji: '📊',
    name: 'Chanakya',
    sub: 'Economics',
    mission: 'Build sustainable funding without dependency.',
    owns: [
      'PPPP model: 51% community + 30% loans + 15% beneficiaries + 4% CSR',
      'CSR partnerships &amp; corporate engagement',
      'Government scheme facilitation',
      'Community fund audit &amp; transparency',
      'BC pricing &amp; economics',
    ],
    accent: '#7c3aed',
  },
  {
    emoji: '🌟',
    name: 'Vivekananda',
    sub: 'Youth &amp; Energy',
    mission: 'Activate India&apos;s youth as community contributors.',
    owns: [
      'College &amp; university volunteer chapters',
      'Skill development &amp; PMKVY partnerships',
      'Agnisveer veteran reintegration program',
      'Youth leadership &amp; camp coordination',
      'Social media &amp; content amplification',
    ],
    accent: '#0ea5e9',
  },
  {
    emoji: '🇮🇳',
    name: 'Jai Bharat',
    sub: 'Seva &amp; Service',
    mission: 'Direct community service &amp; Gram Swaraj.',
    owns: [
      'Medical &amp; health camps',
      'Tree plantation drives',
      'Disaster relief &amp; rapid response',
      'Gram Swaraj village self-reliance program',
      'Swachh Bharat community drives',
    ],
    accent: '#ef4444',
  },
];

export default function FiveWingsPage() {
  return (
    <>
      <section className="page-hero">
        <div>
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <Link href="/about">About</Link>
            <i className="fas fa-chevron-right"></i>
            <span>The Five Wings</span>
          </div>
          <h1>The Five <span>Panchatantra Wings</span></h1>
          <p>bNg organises every activity into five wings — each inspired by a legendary Indian thinker, each with a clear mandate.</p>
        </div>
      </section>

      <section className="section" style={{ background: 'white' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div style={{ display: 'grid', gap: '32px' }}>
            {WINGS.map((w, i) => (
              <div
                key={w.name}
                className="reveal"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '180px 1fr',
                  gap: '32px',
                  alignItems: 'flex-start',
                  background: i % 2 === 0 ? 'var(--off-white)' : 'var(--mint)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '36px',
                  borderLeft: `6px solid ${w.accent}`,
                }}
              >
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '88px', lineHeight: 1, marginBottom: '8px' }}>{w.emoji}</div>
                  <div style={{ fontFamily: 'Poppins', fontSize: '22px', fontWeight: 900, color: w.accent }}>{w.name}</div>
                  <div style={{ fontSize: '13px', color: 'var(--gray)', fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: w.sub }} />
                </div>
                <div>
                  <div className="section-label" style={{ color: w.accent }}>Mission</div>
                  <h3 style={{ fontSize: '20px', color: 'var(--dark-green)', marginBottom: '18px' }}>{w.mission}</h3>
                  <h4 style={{ fontFamily: 'Poppins', fontSize: '13px', color: 'var(--dark-green)', marginBottom: '12px', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                    What This Wing Owns
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {w.owns.map((o) => (
                      <li
                        key={o}
                        style={{ padding: '8px 0', borderBottom: '1px solid rgba(0,0,0,0.06)', fontSize: '14px', color: 'var(--dark)', display: 'flex', gap: '10px', alignItems: 'flex-start' }}
                      >
                        <i className="fas fa-check-circle" style={{ color: w.accent, marginTop: '4px' }}></i>
                        <span dangerouslySetInnerHTML={{ __html: o }} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '48px', background: 'var(--dark-green)', borderRadius: 'var(--radius-lg)', padding: '36px', color: 'white', textAlign: 'center' }}>
            <h3 style={{ color: 'var(--amber)', marginBottom: '10px' }}>Want to Join a Wing?</h3>
            <p style={{ opacity: 0.8, marginBottom: '20px' }}>Every bNg member can contribute to any wing based on their skills &amp; interests.</p>
            <Link href="/join" className="btn btn-primary">
              <i className="fas fa-user-plus"></i> Join &amp; Pick a Wing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
