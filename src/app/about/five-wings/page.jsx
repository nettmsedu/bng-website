import Link from 'next/link';

export const metadata = {
  title: 'The Five Panchatantra Wings — About bNg',
  description:
    'Aryabhatta, Karna, Chanakya, Vivekananda, Jai Bharat — the five organisational wings of bNg, with full details on activities, who can join, and real examples.',
};

const WINGS = [
  {
    slug: 'aryabhatta',
    icon: '🤖',
    name: 'Aryabhatta',
    sub: 'Technology & AI',
    namedAfter: 'Aryabhatta — India\u2019s greatest mathematician and astronomer (476 CE)',
    color: '#0C447C',
    bg: '#E6EEF7',
    tagline: 'The Digital Spine of the Barter Economy',
    mission:
      'To build, maintain, and evolve the technology platform that makes bNg\u2019s community barter economy possible — from the mobile app to the AI matching engine to the rural digital literacy programme.',
    activities: [
      ['Vighnana Vahini', 'Solar-powered mobile skill lab deployed to villages — digital literacy, app training, BC wallet setup'],
      ['AI Barter Matching', 'Machine learning engine matches offers and needs across the platform, learning from completed exchanges'],
      ['Rural BPO', 'Connecting digitally literate members with data entry and digital tasks from urban companies — earning BCs'],
      ['PMKVY Digital Centre', 'Registered training centre for government-funded mobile repair, solar installation, IT skill certification'],
      ['QR Infrastructure', 'QR code system for camp attendance, barter completion, BC wallet transfer'],
      ['Aryabhatta AI Chatbot', 'Telugu and Hindi chatbot helping rural members use the platform without English literacy'],
    ],
    whoJoins:
      'IT professionals, computer science students, app developers, data analysts, digital marketing specialists, anyone who completed PMKVY digital literacy certification, and rural youth who want to learn tech through community service.',
    example:
      'The Vighnana Vahini van visited Shadnagar village (Telangana) in March 2025. 34 women who had never used a smartphone completed basic digital literacy in 2 days. 18 of them posted their first barter listings within a week.',
  },
  {
    slug: 'karna',
    icon: '🤝',
    name: 'Karna',
    sub: 'Barter Exchange',
    namedAfter: 'Karna — the Mahabharata warrior known for unparalleled generosity',
    color: '#0F4C35',
    bg: '#E1F5EE',
    tagline: 'Where Every Skill Finds Its Value',
    mission:
      'To run India\u2019s most trusted community barter marketplace — physical Barter Melas and the digital exchange — where every member can list what they have, find what they need, and exchange with dignity.',
    activities: [
      ['Barter Mela Organisation', 'Monthly community exchange events in every active chapter — physical bazaar, no money'],
      ['Listing Moderation', 'Review and approve all barter listings within 24 hours — quality and fairness enforcement'],
      ['BC Catalogue Management', 'Maintaining the redemption catalogue (Solar, Organic, EV, Startup Kits) — procurement and delivery'],
      ['Surplus Goods Programme', 'Accepting surplus inventory from companies, listing in the exchange — converts waste to community value'],
      ['Kisan Barter Melas', 'Dedicated agricultural exchange events connecting farmers with urban professionals'],
      ['Nari Shakti Integration', 'Women\u2019s barter circles — dedicated sessions for women-only exchanges within each Barter Mela'],
    ],
    whoJoins:
      'Farmers, traders, homemakers, artisans, repair professionals, auto drivers, barbers, cooks, and anyone who has a physical product or service skill to offer and wants to learn community marketplace management.',
    example:
      'The Ameerpet Barter Mela (February 2026) had 84 attendees, 62 completed exchanges, and 7 new members registered on the spot. A cycle mechanic received 3 months of maths tutoring for his daughter in exchange for cycle repairs. No money. Pure exchange.',
    nariShaktiNote: true,
  },
  {
    slug: 'chanakya',
    icon: '📊',
    name: 'Chanakya',
    sub: 'Economics & Finance',
    namedAfter: 'Chanakya (Kautilya) — ancient India\u2019s master economist and political strategist',
    color: '#854F0B',
    bg: '#FFF3DC',
    tagline: 'The Financial Backbone of Community Independence',
    mission:
      'To build a sustainable, diversified financial model for bNg that never depends on charity — funding the corpus, managing CSR partnerships, facilitating government schemes, and mentoring member MSMEs.',
    activities: [
      ['PPPP Model Management', '51% community + 30% govt loans + 15% beneficiary alumni + 4% CSR — the four-pillar funding architecture'],
      ['CSR Partnerships', 'Identifying, pitching, and managing corporate CSR partners — quarterly impact reports provided'],
      ['PM Suryaghar Facilitation', 'Helping members apply for government solar subsidy — facilitation fee funds the corpus'],
      ['MSME Mentorship', '10-session business mentorship programme for Startup Kit recipients — from Udyam registration to first sale'],
      ['Annual CA Audit', 'Managing the mandatory annual Chartered Accountant audit — transparency and legal compliance'],
      ['Corpus Management', 'Two-account system: Corpus (product procurement) and Operations (salaries/events) — strict separation'],
    ],
    whoJoins:
      'Finance professionals, chartered accountants, MBA graduates, government scheme experts, bank managers, business consultants, lawyers, and senior members with economics or management backgrounds.',
    example:
      'The Chanakya Wing facilitated 47 PM Suryaghar applications in Q1 2026. 39 were approved. ₹78,000 in facilitation income went to the community corpus — funding 12 Solar Kit redemptions for members who couldn\u2019t reach 8 BC yet.',
  },
  {
    slug: 'vivekananda',
    icon: '🌟',
    name: 'Vivekananda',
    sub: 'Youth & Energy',
    namedAfter: 'Swami Vivekananda — India\u2019s greatest youth icon and spiritual leader',
    color: '#D85A30',
    bg: '#FFEEE6',
    tagline: 'India\u2019s Youth, Activated for Community',
    mission:
      'To activate India\u2019s 65 crore youth as community contributors — channelling their energy, skills, and idealism into the bNg barter economy, disaster preparedness, and a life of Niswardhatha.',
    activities: [
      ['College Chapter Programme', 'bNg chapters at universities and polytechnics — NSS hour recognition being negotiated'],
      ['Agnisveer Integration', 'Post-military Agnisveer veterans placed as DRT leaders, adventure programme coordinators, and startup mentors'],
      ['Disaster Response Teams', '10–20 member DRTs trained per chapter — first aid, flood, earthquake, fire — quarterly drills'],
      ['Adventure & Sports', 'Cycling rallies, trekking, football, yoga championships — youth engagement through physical challenge'],
      ['Skill India / PMKVY', 'Youth skill certification under government programme — mobile repair, solar, electronics, tailoring'],
      ['Social Media Corps', 'Youth volunteers manage bNg\u2019s Instagram, YouTube (Telugu + Hindi), and WhatsApp outreach'],
    ],
    whoJoins:
      'College students, Agnisveer veterans, NCC/NSS participants, sports enthusiasts, social media creators, and any young person under 35 who wants to contribute to India\u2019s community economy and learn leadership through action.',
    example:
      'During the 2023 Hyderabad floods, the bNg Vivekananda Wing\u2019s DRT deployed 38 youth volunteers within 6 hours. They reached 2,100 families 48 hours before any government agency arrived. Pure community power.',
  },
  {
    slug: 'jai-bharat',
    icon: '🇮🇳',
    name: 'Jai Bharat Seva Sadan',
    sub: 'Seva & Wellness',
    namedAfter: 'Jai Bharat — celebration of India\u2019s community service tradition',
    color: '#791F1F',
    bg: '#FFE6E6',
    tagline: 'Direct Service. Community Health. Gram Swaraj.',
    mission:
      'To serve the community directly through health, environment, and social welfare — running medical camps, tree plantation drives, blood donation, and building the Gram Swaraj village self-reliance model. Women lead every Seva Sadan operation.',
    activities: [
      ['Medical Camps', 'Quarterly free health camps per chapter — BP, diabetes, orthopaedic, eye checkup, generic medicines'],
      ['Blood Donation Drives', 'Quarterly drives — 10 Green Rating points per donation, certificates verified within 24 hours'],
      ['Organ & Eye Donation Pledge', 'Register pledge at NOTTO — 20 Green Rating points. bNg facilitates the 5-minute online process.'],
      ['Tree Plantation', 'GPS-tagged planting, quarterly photo verification — 2 pts per tree + 5 pts per maintenance visit'],
      ['Yoga & Ayurveda Sessions', 'Monthly wellness camps — members earn BCs for attending and instructors earn BCs for teaching'],
      ['Gram Swaraj Villages', 'Direct community self-reliance projects — solar, MSME, We Five governance, community composting'],
      ['Nari Shakti Circles', 'Women-only skill circles, safe spaces for women\u2019s barter listings, women\u2019s health camps'],
    ],
    whoJoins:
      'Doctors, nurses, ASHA workers, yoga instructors, Ayurveda practitioners, tree lovers, environmental workers, women\u2019s SHG leaders, senior citizens, and anyone who believes service is the highest form of contribution.',
    example:
      'The Jai Bharat Wing\u2019s women\u2019s health camp in Warangal (January 2026) served 340 women in one day — BP testing, anaemia screening, and maternal health consultations. The entire camp cost ₹3,200 in medicines. Everything else was bartered.',
    nariShaktiNote: true,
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
          <p>
            bNg organises every activity into five wings — each inspired by a legendary Indian thinker, each with a clear mandate.
            Click any wing below to learn what it does and how to join.
          </p>
        </div>
      </section>

      {/* Quick wing nav */}
      <section style={{ background: 'white', padding: '24px 5%', borderBottom: '1px solid var(--light-gray)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {WINGS.map((w) => (
            <a
              key={w.slug}
              href={`#${w.slug}`}
              style={{
                background: w.bg,
                color: w.color,
                padding: '10px 20px',
                borderRadius: 50,
                fontSize: 14,
                fontWeight: 700,
                textDecoration: 'none',
                fontFamily: 'Poppins',
              }}
            >
              {w.icon} {w.name}
            </a>
          ))}
        </div>
      </section>

      {WINGS.map((w, i) => (
        <section
          key={w.slug}
          id={w.slug}
          className="section reveal"
          style={{
            background: i % 2 === 0 ? 'white' : 'var(--off-white)',
            scrollMarginTop: '80px',
          }}
        >
          <div className="container" style={{ maxWidth: '1000px' }}>
            {/* Wing header card */}
            <div
              style={{
                background: w.bg,
                borderRadius: 'var(--radius-lg)',
                padding: '32px 36px',
                marginBottom: '32px',
                borderLeft: `6px solid ${w.color}`,
                display: 'grid',
                gridTemplateColumns: 'auto 1fr',
                gap: '24px',
                alignItems: 'center',
              }}
            >
              <div style={{ fontSize: '72px', lineHeight: 1 }}>{w.icon}</div>
              <div>
                <div style={{ fontFamily: 'Poppins', fontSize: '11px', fontWeight: 800, letterSpacing: '2px', color: w.color, textTransform: 'uppercase', marginBottom: '6px' }}>
                  Wing {i + 1}
                </div>
                <h2 style={{ fontSize: '28px', color: w.color, fontFamily: 'Poppins', fontWeight: 800, marginBottom: '6px' }}>
                  {w.name}{' '}
                  <span style={{ fontWeight: 600, color: 'var(--dark-green)', fontSize: '20px' }}>· {w.sub}</span>
                </h2>
                <div style={{ fontSize: '14px', color: 'var(--dark)', fontWeight: 600, fontStyle: 'italic', marginBottom: '4px' }}>
                  {w.tagline}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--gray)' }}>{w.namedAfter}</div>
              </div>
            </div>

            {/* Mission */}
            <div style={{ marginBottom: '28px' }}>
              <h3
                style={{
                  fontFamily: 'Poppins',
                  fontSize: '13px',
                  fontWeight: 800,
                  letterSpacing: '2px',
                  color: w.color,
                  textTransform: 'uppercase',
                  marginBottom: '10px',
                }}
              >
                Mission
              </h3>
              <p style={{ fontSize: '16px', color: 'var(--dark)', lineHeight: 1.8 }}>{w.mission}</p>
            </div>

            {/* Activities */}
            <div style={{ marginBottom: '28px' }}>
              <h3
                style={{
                  fontFamily: 'Poppins',
                  fontSize: '13px',
                  fontWeight: 800,
                  letterSpacing: '2px',
                  color: w.color,
                  textTransform: 'uppercase',
                  marginBottom: '14px',
                }}
              >
                What This Wing Does
              </h3>
              <div className="grid-2" style={{ gap: '14px' }}>
                {w.activities.map((a) => (
                  <div
                    key={a[0]}
                    style={{
                      background: 'white',
                      borderRadius: 'var(--radius)',
                      padding: '16px 18px',
                      boxShadow: 'var(--shadow)',
                      borderLeft: `3px solid ${w.color}`,
                    }}
                  >
                    <div style={{ fontFamily: 'Poppins', fontSize: '14px', fontWeight: 700, color: w.color, marginBottom: '4px' }}>
                      {a[0]}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--gray)', lineHeight: 1.5 }}>{a[1]}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Who should join */}
            <div style={{ background: 'var(--mint)', borderRadius: 'var(--radius)', padding: '20px 24px', marginBottom: '20px' }}>
              <h3
                style={{
                  fontFamily: 'Poppins',
                  fontSize: '13px',
                  fontWeight: 800,
                  letterSpacing: '2px',
                  color: 'var(--dark-green)',
                  textTransform: 'uppercase',
                  marginBottom: '8px',
                }}
              >
                Who Should Join This Wing
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--dark)', lineHeight: 1.7 }}>{w.whoJoins}</p>
            </div>

            {/* Real example */}
            <div
              style={{
                background: 'white',
                borderLeft: `4px solid var(--amber)`,
                padding: '16px 22px',
                marginBottom: '20px',
                fontStyle: 'italic',
                borderRadius: '0 var(--radius) var(--radius) 0',
                boxShadow: 'var(--shadow)',
              }}
            >
              <div style={{ fontFamily: 'Poppins', fontSize: '11px', fontWeight: 800, letterSpacing: '2px', color: 'var(--amber)', textTransform: 'uppercase', marginBottom: '6px', fontStyle: 'normal' }}>
                Real Example
              </div>
              <div style={{ fontSize: '14px', color: 'var(--dark)', lineHeight: 1.7 }}>{w.example}</div>
            </div>

            {/* Nari Shakti note */}
            {w.nariShaktiNote && (
              <div style={{ background: '#FDEDF9', borderRadius: 'var(--radius)', padding: '14px 18px', marginBottom: '20px', borderLeft: '3px solid #c2185b' }}>
                <span style={{ fontSize: '13px', color: '#c2185b', fontWeight: 700 }}>🌸 Nari Shakti integration:</span>{' '}
                <span style={{ fontSize: '13px', color: 'var(--dark)' }}>
                  This wing has dedicated women-only programmes. The Seva Adhyaksha (Service Head) of every chapter is required to be a woman.
                </span>
              </div>
            )}

            {/* Join CTA */}
            <div style={{ textAlign: 'center' }}>
              <Link
                href="/join"
                className="btn btn-lg"
                style={{ background: w.color, color: 'white' }}
              >
                <i className="fas fa-arrow-right"></i> Join the {w.name} Wing
              </Link>
            </div>
          </div>
        </section>
      ))}

      {/* Multi-wing note */}
      <section style={{ background: 'var(--mint)', padding: '60px 5%' }}>
        <div className="container" style={{ maxWidth: '720px', textAlign: 'center' }}>
          <div className="section-label">Note for Members</div>
          <h2 style={{ fontSize: 'clamp(22px,3vw,32px)', color: 'var(--dark-green)', fontWeight: 800, marginBottom: '14px' }}>
            You Can Contribute to <span style={{ color: 'var(--green)' }}>Multiple Wings</span>
          </h2>
          <p style={{ color: 'var(--gray)', fontSize: '16px', lineHeight: 1.7 }}>
            Wings are activity categories, not exclusive memberships. A doctor running a medical camp (Jai Bharat) can also mentor a Startup Kit
            recipient (Chanakya) and post digital services on the barter exchange (Karna). Multi-wing contributors typically accumulate Green
            Rating points faster.
          </p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{ padding: '72px 5%', background: 'linear-gradient(135deg,var(--green),var(--dark-green))', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(26px,4vw,42px)', color: 'white', fontWeight: 900, marginBottom: '12px' }}>
          Pick a Wing. <span style={{ color: 'var(--amber)' }}>Pick Your Mandate.</span>
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '17px', marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px' }}>
          Every bNg member is a contributor. Where will you start?
        </p>
        <Link href="/join" className="btn btn-primary btn-lg">
          <i className="fas fa-user-plus"></i> Register Free → Pick Your Wing
        </Link>
      </section>
    </>
  );
}
