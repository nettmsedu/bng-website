import Link from 'next/link';

export const metadata = {
  title: 'Sitemap — bNg Barter & Green Foundation',
  description: 'Complete index of all pages on the bNg website.',
};

const SECTIONS = [
  {
    h: 'Main Pages',
    icon: '🏠',
    links: [
      { href: '/', label: 'Home', d: 'bNg homepage with overview and impact counters' },
      { href: '/about', label: 'About bNg', d: 'Mission, founder, journey, and values' },
      { href: '/how-it-works', label: 'How It Works', d: 'Barter Credits, Green Rating, FAQs' },
      { href: '/barter-exchange', label: 'Barter Exchange', d: 'Live listings of offers and needs' },
      { href: '/causes', label: 'Our Causes', d: 'Seven community programs we run' },
      { href: '/impact', label: 'Our Impact', d: 'Live numbers, stories, media coverage' },
      { href: '/govt-schemes', label: 'Government Schemes', d: 'Schemes we facilitate for members' },
      { href: '/blog', label: 'Blog', d: 'Member stories and updates' },
      { href: '/contact', label: 'Contact', d: 'Office address, WhatsApp, social media' },
      { href: '/join', label: 'Join Free', d: 'Volunteer, Barter, or CSR registration' },
      { href: '/dashboard', label: 'Member Dashboard', d: 'Wallet, listings, network (members only)' },
    ],
  },
  {
    h: 'About Sub-Pages',
    icon: '🪔',
    links: [
      { href: '/about/five-wings', label: 'The Five Panchatantra Wings', d: 'Aryabhatta, Karna, Chanakya, Vivekananda, Jai Bharat' },
      { href: '/about/we-five', label: 'The We Five — Chapter Governance', d: 'Seva Adhyaksha, Vyapar Pramukh, Yuva Neta, Gyan Pradhan, Nidhi Rakshak' },
    ],
  },
  {
    h: 'Causes (Anchors on /causes)',
    icon: '🌱',
    links: [
      { href: '/causes#green-energy', label: 'Green Energy', d: 'Solar, EV, clean power for every home' },
      { href: '/causes#women', label: 'Women Empowerment', d: 'Skill, earn, lead — Nari Shakti at the centre' },
      { href: '/causes#startups', label: 'Rural Startups', d: 'From idea to MSME Udyam in 30 days' },
      { href: '/causes#trees', label: 'Tree Plantation', d: '8,200 trees planted. Target: 1 lakh by 2028.' },
      { href: '/causes#health', label: 'Healthcare Camps', d: 'Free checkups. Trusted doctors. No queues.' },
      { href: '/causes#disaster', label: 'Disaster Management', d: 'Community-first relief, volunteer mobilisation' },
      { href: '/causes#gram-swaraj', label: 'Gram Swaraj', d: 'Village self-reliance — Gandhi\u2019s vision, our mission' },
    ],
  },
  {
    h: 'Legal & Policy',
    icon: '📋',
    links: [
      { href: '/privacy-policy', label: 'Privacy Policy', d: 'How we collect, use, and protect your data' },
      { href: '/terms-of-use', label: 'Terms of Use', d: 'Community standards for using the platform' },
      { href: '/sitemap', label: 'Sitemap', d: 'This page' },
    ],
  },
];

export default function SitemapPage() {
  return (
    <>
      <section className="page-hero">
        <div>
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <span>Sitemap</span>
          </div>
          <h1>Site<span>map</span></h1>
          <p>Every page on the bNg website, organised. Use this to find anything quickly.</p>
        </div>
      </section>

      <section className="section" style={{ background: 'white' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          {SECTIONS.map((section) => (
            <div key={section.h} style={{ marginBottom: '48px' }}>
              <h2
                style={{
                  fontFamily: 'Poppins',
                  fontSize: '22px',
                  color: 'var(--dark-green)',
                  marginBottom: '20px',
                  paddingBottom: '12px',
                  borderBottom: '2px solid var(--mint)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <span>{section.icon}</span>
                <span>{section.h}</span>
              </h2>
              <div style={{ display: 'grid', gap: '8px' }}>
                {section.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    style={{
                      display: 'flex',
                      gap: '14px',
                      padding: '14px 18px',
                      background: 'var(--off-white)',
                      borderRadius: 'var(--radius)',
                      textDecoration: 'none',
                      transition: 'background 0.2s',
                      borderLeft: '3px solid transparent',
                    }}
                  >
                    <i className="fas fa-link" style={{ color: 'var(--green)', marginTop: '4px', fontSize: '13px' }}></i>
                    <div>
                      <div style={{ fontFamily: 'Poppins', fontSize: '15px', fontWeight: 700, color: 'var(--dark-green)', marginBottom: '2px' }}>
                        {l.label}
                      </div>
                      <div style={{ fontSize: '13px', color: 'var(--gray)' }}>{l.d}</div>
                      <div style={{ fontSize: '11px', color: 'var(--gray)', fontFamily: 'monospace', marginTop: '4px' }}>
                        {l.href}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div
            style={{
              background: 'var(--mint)',
              borderRadius: 'var(--radius)',
              padding: '24px',
              marginTop: '40px',
              textAlign: 'center',
              borderLeft: '4px solid var(--green)',
            }}
          >
            <strong style={{ color: 'var(--dark-green)' }}>For Search Engines:</strong>{' '}
            <span style={{ color: 'var(--dark)' }}>
              An XML sitemap is also available at{' '}
              <a href="/sitemap.xml" style={{ color: 'var(--green)', fontWeight: 600 }}>
                /sitemap.xml
              </a>
              {' '}for crawlers.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
