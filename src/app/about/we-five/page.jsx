import Link from 'next/link';

export const metadata = {
  title: 'The We Five — bNg Chapter Governance | About bNg',
  description:
    'Every bNg chapter is run by a 5-member elected council: Seva Adhyaksha, Vyapar Pramukh, Yuva Neta, Gyan Pradhan, Nidhi Rakshak. Min 3 of 5 are women.',
};

const ROLES = [
  {
    sanskrit: 'Seva Adhyaksha',
    english: 'Service President',
    icon: '🤲',
    color: '#791F1F',
    bg: '#FFE6E6',
    owns: 'Runs all community service activities at the chapter — health camps, tree plantation, blood donation, Nari Shakti circles, elder care, cleanliness drives.',
    womenOnly: true,
    womenNote: 'The Seva Adhyaksha of every chapter MUST be a woman — non-negotiable. This role anchors the Nari Shakti governance principle.',
  },
  {
    sanskrit: 'Vyapar Pramukh',
    english: 'Barter Chief',
    icon: '🔄',
    color: '#854F0B',
    bg: '#FFF3DC',
    owns: 'Coordinates the local Barter Mela, moderates online listings from the chapter, resolves member disputes within 72 hours, manages BC catalogue procurement.',
  },
  {
    sanskrit: 'Yuva Neta',
    english: 'Youth Leader',
    icon: '🌟',
    color: '#D85A30',
    bg: '#FFEEE6',
    owns: 'Plans youth camps, yoga retreats, sports events, college chapter outreach. Coordinates Disaster Response Team (DRT) drills and Agnisveer veteran integration.',
  },
  {
    sanskrit: 'Gyan Pradhan',
    english: 'Knowledge Head',
    icon: '💻',
    color: '#0C447C',
    bg: '#E6EEF7',
    owns: 'Onboards new members to the app, runs QR check-ins at camps, trains members on the BC wallet & dashboard, manages Vighnana Vahini visit scheduling.',
  },
  {
    sanskrit: 'Nidhi Rakshak',
    english: 'Fund Guardian',
    icon: '📋',
    color: '#0F4C35',
    bg: '#E1F5EE',
    owns: 'Chapter finances: budgets, inventory, monthly reporting to HQ, joint signatory on corpus withdrawals, liaison with the central Chanakya Wing.',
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
            <span>The We Five</span>
          </div>
          <h1>The <span>We Five</span> — Chapter Governance</h1>
          <p>
            Every bNg chapter is run by 5 elected members. Five Sanskrit-named roles. Five accountabilities.
            Minimum 3 of 5 must be women. Community-elected. Community-accountable.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container" style={{ maxWidth: '820px', textAlign: 'center' }}>
          <div className="section-label">What is We Five?</div>
          <h2 className="section-title">Five People. <span>One Chapter.</span></h2>
          <p style={{ color: 'var(--gray)', fontSize: '16px', marginBottom: '20px', lineHeight: 1.7 }}>
            bNg doesn&apos;t centralise everything in Hyderabad. Every chapter — whether it&apos;s Ameerpet,
            Medchal, or a village in Warangal district — is run by its own five-member elected council.
            This keeps decisions local, accountability visible, and trust high.
          </p>
          <p style={{ color: 'var(--gray)', fontSize: '15px', lineHeight: 1.7 }}>
            <strong>Note:</strong> The We Five is different from the Panchatantra Wings.
            The Wings are org-wide functional divisions; the We Five is a chapter&apos;s elected operating
            committee. A chapter&apos;s Gyan Pradhan may work with the central Aryabhatta Wing, for example.
          </p>
        </div>
      </section>

      {/* THE 5 ROLES */}
      <section className="section" style={{ background: 'var(--off-white)' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div className="section-header center reveal">
            <div className="section-label">The Five Roles</div>
            <h2 className="section-title">Each Chapter&apos;s <span>Elected Council</span></h2>
          </div>
          <div style={{ display: 'grid', gap: '20px' }} className="reveal">
            {ROLES.map((r, i) => (
              <div
                key={r.sanskrit}
                style={{
                  background: 'white',
                  borderRadius: 'var(--radius-lg)',
                  padding: '28px 32px',
                  boxShadow: 'var(--shadow)',
                  borderLeft: `5px solid ${r.color}`,
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr',
                  gap: '24px',
                  alignItems: 'flex-start',
                }}
              >
                <div
                  style={{
                    width: '80px',
                    height: '80px',
                    background: r.bg,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '40px',
                    flexShrink: 0,
                  }}
                >
                  {r.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: 'Poppins',
                      fontSize: '11px',
                      fontWeight: 800,
                      letterSpacing: '2px',
                      color: r.color,
                      textTransform: 'uppercase',
                      marginBottom: '4px',
                    }}
                  >
                    Role {i + 1}
                  </div>
                  <h3
                    style={{
                      fontFamily: 'Poppins',
                      fontSize: '22px',
                      fontWeight: 800,
                      color: r.color,
                      marginBottom: '4px',
                    }}
                  >
                    {r.sanskrit}
                  </h3>
                  <div style={{ fontSize: '14px', color: 'var(--gray)', fontStyle: 'italic', marginBottom: '12px' }}>
                    ({r.english})
                  </div>
                  <p style={{ fontSize: '15px', color: 'var(--dark)', lineHeight: 1.7 }}>{r.owns}</p>
                  {r.womenOnly && (
                    <div
                      style={{
                        marginTop: '14px',
                        background: '#FDEDF9',
                        borderRadius: 'var(--radius)',
                        padding: '12px 16px',
                        borderLeft: '3px solid #c2185b',
                      }}
                    >
                      <span style={{ fontSize: '13px', color: '#c2185b', fontWeight: 700 }}>🌸 Reserved for women:</span>{' '}
                      <span style={{ fontSize: '13px', color: 'var(--dark)' }}>{r.womenNote}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ELECTION PROCESS */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="section-header center reveal">
            <div className="section-label">How They&apos;re Chosen</div>
            <h2 className="section-title">The <span>Election Process</span></h2>
            <p className="section-sub">No appointments. No nominations from HQ. Pure community vote every 2 years.</p>
          </div>
          <div className="grid-2 reveal" style={{ gap: '20px' }}>
            {[
              {
                n: '1',
                t: 'Eligibility to Stand',
                d: 'Must be Gold tier Green Rating (150+ points) at time of nomination. Must have been an active member for at least 12 months. Politicians and political party office-bearers are explicitly excluded by the founding MOA.',
              },
              {
                n: '2',
                t: 'Eligibility to Vote',
                d: 'Silver tier (51+ points) members of the chapter can vote. Each voter ranks 5 candidates from their preferred role list. Voting happens via secure SMS OTP — no app needed.',
              },
              {
                n: '3',
                t: 'Women\u2019s Reservation Rule',
                d: 'Minimum 3 of 5 elected positions must be held by women. Seva Adhyaksha is always a woman. If election results don\u2019t meet this, the next-highest-voted woman takes the seat.',
              },
              {
                n: '4',
                t: 'Term & Rotation',
                d: '2-year terms. Maximum 2 consecutive terms in the same role. Power rotation is by design — prevents entrenchment and burnout. After 2 terms, member must wait 2 years before standing again.',
              },
              {
                n: '5',
                t: 'Performance Floor',
                d: 'A We Five member who drops below Gold tier mid-term gets 30 days to restore their Green Rating. If they don\u2019t, the position is opened for by-election.',
              },
              {
                n: '6',
                t: 'Recall Provision',
                d: 'Chapter members can initiate a recall vote with 25% petition signatures. If 2/3 majority votes for recall in the resulting vote, the seat is vacated and re-elected.',
              },
            ].map((s) => (
              <div
                key={s.n}
                style={{
                  background: 'var(--mint)',
                  borderRadius: 'var(--radius)',
                  padding: '22px',
                  borderTop: '3px solid var(--green)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: 'var(--green)',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'Poppins',
                      fontWeight: 800,
                      fontSize: '15px',
                    }}
                  >
                    {s.n}
                  </div>
                  <h4 style={{ fontFamily: 'Poppins', fontSize: '16px', color: 'var(--dark-green)', fontWeight: 700 }}>
                    {s.t}
                  </h4>
                </div>
                <p style={{ fontSize: '14px', color: 'var(--dark)', lineHeight: 1.6 }}>{s.d}</p>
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
              { e: '🎯', t: 'Clear Accountability', d: 'No ambiguity. Five people, five clearly-named roles, written job descriptions, monthly public reports.' },
              { e: '⚡', t: 'Fast Decisions', d: 'A 5-person elected team decides in days what bureaucratic NGO boards take weeks for.' },
              { e: '🤝', t: 'Local Trust', d: 'Council members are from the same neighbourhood — they know members personally and lose election if they fail.' },
              { e: '📈', t: 'Easy to Scale', d: 'Every new village/locality just needs 5 committed people. We train, they run their chapter.' },
              { e: '🔁', t: 'Rotation Built-In', d: 'Term limits prevent power concentration. After 2 terms, fresh leadership steps up.' },
              { e: '🧾', t: 'Transparent Reporting', d: 'Every chapter publishes monthly reports — read by all members. No hidden decisions.' },
            ].map((x) => (
              <div
                key={x.t}
                style={{
                  background: 'white',
                  borderRadius: 'var(--radius)',
                  padding: '22px',
                  textAlign: 'center',
                  boxShadow: 'var(--shadow)',
                }}
              >
                <div style={{ fontSize: '36px', marginBottom: '10px' }}>{x.e}</div>
                <div style={{ fontFamily: 'Poppins', fontSize: '15px', fontWeight: 700, color: 'var(--dark-green)', marginBottom: '6px' }}>
                  {x.t}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--gray)', lineHeight: 1.5 }}>{x.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO ASPIRE */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container" style={{ maxWidth: '760px', textAlign: 'center' }}>
          <div className="section-label">For Aspiring Members</div>
          <h2 className="section-title">How to <span>Stand for Election</span></h2>
          <div
            style={{
              background: 'var(--off-white)',
              borderRadius: 'var(--radius-lg)',
              padding: '32px',
              textAlign: 'left',
              marginTop: '24px',
            }}
          >
            <ol style={{ paddingLeft: '24px', lineHeight: 1.9, fontSize: '15px', color: 'var(--dark)' }}>
              <li>Register as a bNg member and start contributing — barters, time donations, camps.</li>
              <li>Reach Silver tier (51+ Green Rating points) — gives you voting rights.</li>
              <li>Stay active for at least 12 months — eligibility to stand requires 1-year tenure.</li>
              <li>Reach Gold tier (151+ points) — required to stand for any We Five role.</li>
              <li>When elections are announced (every 2 years per chapter), nominate yourself by SMS.</li>
              <li>Campaign at Barter Melas — share your vision with chapter members.</li>
              <li>Top-5 vote-getters across roles win — subject to women&apos;s reservation rule.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '72px 5%', background: 'linear-gradient(135deg,var(--green),var(--dark-green))', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(26px,4vw,42px)', color: 'white', fontWeight: 900, marginBottom: '12px' }}>
          Start a <span style={{ color: 'var(--amber)' }}>We Five</span> in Your Area
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '17px', marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px' }}>
          Got 4 friends who want to start a bNg chapter in your village or locality?
          Reach out — we&apos;ll train and support you through the founding We Five elections.
        </p>
        <Link href="/contact" className="btn btn-primary btn-lg">
          <i className="fas fa-envelope"></i> Contact bNg HQ
        </Link>
      </section>
    </>
  );
}
