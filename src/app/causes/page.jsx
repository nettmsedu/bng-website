import Link from 'next/link';

export const metadata = {
  title: 'Our Causes — bNg | Green Energy, Women, Rural, Trees, Health, Disaster',
  description:
    'The six community causes that every bNg contribution supports — Green Energy, Women Empowerment, Rural Startups, Tree Plantation, Healthcare, Disaster Management.',
};

const CAUSES = [
  {
    slug: 'green-energy',
    emoji: '☀️',
    name: 'Green Energy',
    tagline: 'Solar, EV & clean power for every home',
    color: '#FFF7E6',
    accent: 'var(--amber)',
    summary:
      "Rural India's biggest monthly expense after food is energy — diesel pumps, kerosene, grid outages. bNg members who contribute time earn Barter Credits redeemable for solar lamps, home solar kits, EV cycles, and help applying for PM Suryaghar & PM Kusum subsidies.",
    impact: [
      { n: '420', l: 'Homes with solar lighting' },
      { n: '68', l: 'EV cycles redeemed' },
      { n: '12', l: 'Villages with community solar' },
    ],
    bng: 'We match members who need solar with trained volunteers who can install, and help both sides access the subsidy. Installations happen at Barter Melas — no cash changes hands.',
  },
  {
    slug: 'women',
    emoji: '👩',
    name: 'Women Empowerment',
    tagline: 'Skill. Earn. Lead.',
    color: '#FFE6F0',
    accent: '#c2185b',
    summary:
      'bNg is women-led. Founded by Smt. Laxmi Sravanthi, we built a system where a tailor, a home-cook, or a farm worker can turn her skills into community credits without asking anyone for money.',
    impact: [
      { n: '1,840', l: 'Women members' },
      { n: '310', l: 'Women-led barter listings' },
      { n: '27', l: 'Women who reached Platinum' },
    ],
    bng: "Dedicated skill circles — tailoring, pickle & papad making, mehendi, home tuition, childcare — run in every chapter. Women members get priority in matching and a direct WhatsApp line to the women's helpdesk.",
  },
  {
    slug: 'startups',
    emoji: '🏭',
    name: 'Rural Startups',
    tagline: 'From idea to Udyam in 30 days',
    color: '#E6F7F0',
    accent: 'var(--green)',
    summary:
      'Every village has 10 people with a business idea and no capital. bNg helps them register under MSME Udyam for free, access startup kits through BC redemption, and find their first customers inside the bNg network.',
    impact: [
      { n: '64', l: 'Startups launched' },
      { n: '180', l: 'MSME Udyam filings helped' },
      { n: '8', l: 'Graduated to bank loans' },
    ],
    bng: 'Startup kits (tools, basic inventory, packaging) redeemable at 30 BC. Mentorship circles run monthly. Every new startup lists its offering on the Barter Exchange from day one.',
  },
  {
    slug: 'trees',
    emoji: '🌳',
    name: 'Tree Plantation',
    tagline: '8,200 trees planted. Target: 1 lakh by 2028.',
    color: '#E1F5EE',
    accent: 'var(--dark-green)',
    summary:
      "Every bNg member plants at least 2 trees at induction. Maintenance visits earn Green Rating points. Saplings are sourced from partner nurseries — often themselves bartered for members' services.",
    impact: [
      { n: '8,200', l: 'Trees planted' },
      { n: '94%', l: 'Survival rate (12-month)' },
      { n: '47', l: 'Villages with bNg groves' },
    ],
    bng: 'Members upload geo-tagged photos of their trees every quarter. 10 Green Rating points per tree + 5 more per maintenance visit. Community groves are mapped and publicly viewable.',
  },
  {
    slug: 'health',
    emoji: '🏥',
    name: 'Healthcare Camps',
    tagline: 'Free checkups. Trusted doctors. No queues.',
    color: '#FFE6E6',
    accent: '#c62828',
    summary:
      "Doctors who volunteer for bNg camps earn Barter Credits too — 6 BC per half-day camp. That's how we keep camps free for everyone. Members without members can get basic checkups, BP/sugar tests, free generic medicines.",
    impact: [
      { n: '142', l: 'Camps held' },
      { n: '11,400', l: 'Patients seen' },
      { n: '38', l: 'Doctor-members' },
    ],
    bng: 'Quarterly camps in every chapter. QR check-in so attendance counts as a time-donation for both doctor and volunteers. Follow-up WhatsApp reminders for members flagged with high BP/sugar.',
  },
  {
    slug: 'disaster',
    emoji: '🚨',
    name: 'Disaster Management',
    tagline: 'Community first, always',
    color: '#F0E6FF',
    accent: '#6a1b9a',
    summary:
      'During the 2023 Hyderabad floods, bNg members delivered food, clean water, and temporary shelter to 2,100 families — 48 hours before any government agency reached them. Pure community power.',
    impact: [
      { n: '2,100+', l: 'Families supported in 2023' },
      { n: '24hrs', l: 'Average first-response time' },
      { n: '190', l: 'Trained volunteers' },
    ],
    bng: 'Disaster-response volunteers get priority WhatsApp alerts. Camp-kits (blankets, dry rations, water filters) are pre-positioned at chapter offices. Every response action is BC-rewarded.',
  },
];

export default function CausesPage() {
  return (
    <>
      <section className="page-hero">
        <div>
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <span>Our Causes</span>
          </div>
          <h1>Our <span>Six Causes</span></h1>
          <p>Every barter, every donated hour, every Barter Credit — routes into one of these six community programs.</p>
        </div>
      </section>

      {/* QUICK NAV */}
      <section style={{ background: 'white', padding: '28px 5%', borderBottom: '1px solid var(--light-gray)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {CAUSES.map((c) => (
            <a
              key={c.slug}
              href={`#${c.slug}`}
              style={{ background: c.color, color: c.accent, padding: '8px 18px', borderRadius: 50, fontSize: 13, fontWeight: 700, textDecoration: 'none' }}
            >
              {c.emoji} {c.name}
            </a>
          ))}
        </div>
      </section>

      {CAUSES.map((c, i) => (
        <section
          key={c.slug}
          id={c.slug}
          className="section reveal"
          style={{ background: i % 2 === 0 ? 'var(--off-white)' : 'white', scrollMarginTop: '80px' }}
        >
          <div className="container">
            <div className="grid-2" style={{ gap: '48px', alignItems: 'center', maxWidth: '1000px', margin: '0 auto' }}>
              <div
                style={{
                  background: c.color,
                  borderRadius: 'var(--radius-lg)',
                  padding: '48px',
                  textAlign: 'center',
                  minHeight: '280px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <div style={{ fontSize: '88px', marginBottom: '12px' }}>{c.emoji}</div>
                <h2 style={{ fontSize: '28px', color: c.accent, marginBottom: '6px' }}>{c.name}</h2>
                <p style={{ color: 'var(--dark)', fontSize: '14px', fontWeight: 600 }}>{c.tagline}</p>
              </div>
              <div>
                <div className="section-label">Our {c.name} Program</div>
                <h3 style={{ fontSize: '24px', color: 'var(--dark-green)', marginBottom: '14px' }}>{c.tagline}</h3>
                <p style={{ color: 'var(--gray)', fontSize: '15px', marginBottom: '20px' }}>{c.summary}</p>

                <h4 style={{ fontFamily: 'Poppins', fontSize: '14px', color: c.accent, marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1.5px' }}>
                  How bNg Helps
                </h4>
                <p style={{ color: 'var(--gray)', fontSize: '14px', marginBottom: '24px', lineHeight: 1.7 }}>{c.bng}</p>

                <div className="grid-3" style={{ gap: '12px' }}>
                  {c.impact.map((x) => (
                    <div key={x.l} style={{ background: 'white', borderRadius: 'var(--radius)', padding: '14px', textAlign: 'center', boxShadow: 'var(--shadow)' }}>
                      <div style={{ fontFamily: 'Poppins', fontSize: '22px', fontWeight: 900, color: c.accent }}>{x.n}</div>
                      <div style={{ fontSize: '12px', color: 'var(--gray)' }}>{x.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section style={{ padding: '80px 5%', background: 'linear-gradient(135deg,var(--green),var(--dark-green))', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(28px,4vw,46px)', color: 'white', fontWeight: 900, marginBottom: '14px' }}>
          Pick Your <span style={{ color: 'var(--amber)' }}>Cause.</span> Contribute.
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '18px', marginBottom: '36px' }}>
          Every 2 hours you donate turns into 1 Barter Credit. Every credit powers one of the six causes above.
        </p>
        <Link href="/join" className="btn btn-primary btn-lg">
          <i className="fas fa-hand-holding-heart"></i> Join &amp; Contribute
        </Link>
      </section>
    </>
  );
}
