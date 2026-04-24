import Link from 'next/link';

export const metadata = {
  title: 'How bNg Works — Barter Credits, Green Rating & More',
};

export default function HowItWorksPage() {
  return (
    <>
      <section className="page-hero">
        <div>
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <span>How It Works</span>
          </div>
          <h1>How <span>bNg Works</span></h1>
          <p>The complete guide to barter credits, green rating, time donations, and the community network.</p>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="section" style={{ background: 'var(--dark-green)' }}>
        <div style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center', color: 'white' }} className="reveal">
          <div className="section-label" style={{ color: 'var(--amber)' }}>The Problem</div>
          <h2 style={{ fontSize: 'clamp(28px,4vw,42px)', color: 'white', marginBottom: '18px' }}>
            India&apos;s donation systems are <span style={{ color: 'var(--amber)' }}>broken.</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '17px', lineHeight: 1.8 }}>
            Once you donate money, you&apos;re done. You forget. The recipient becomes dependent.
            The system collapses the moment the donor stops. There&apos;s no dignity, no exchange, no future.
            Charity creates a one-way street. <strong style={{ color: 'white' }}>bNg builds a two-way highway.</strong>
          </p>
        </div>
      </section>

      {/* THE bNg DIFFERENCE */}
      <section className="section" style={{ background: 'white' }}>
        <div className="section-header center reveal">
          <div className="section-label">The Difference</div>
          <h2 className="section-title">Old Donation vs. <span>bNg Barter</span></h2>
        </div>
        <div className="container reveal" style={{ maxWidth: '820px' }}>
          <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0, borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
            <thead>
              <tr>
                <th style={{ padding: '20px 24px', background: '#FFE6E6', color: '#991b1b', fontFamily: 'Poppins', fontSize: '16px', textAlign: 'left' }}>
                  ❌ Old Donation Model
                </th>
                <th style={{ padding: '20px 24px', background: 'var(--mint)', color: 'var(--dark-green)', fontFamily: 'Poppins', fontSize: '16px', textAlign: 'left' }}>
                  ✅ bNg Barter Model
                </th>
              </tr>
            </thead>
            <tbody style={{ background: 'white' }}>
              {[
                ['Money flows one way', 'Value is exchanged both ways'],
                ['Creates long-term dependency', 'Builds dignity &amp; self-reliance'],
                ['Donor forgets after giving', 'Ongoing community relationship'],
                ['Recipient has no agency', 'Everyone contributes and earns'],
                ['Stops when funds dry up', 'Self-sustaining — grows forever'],
                ['Individual transaction', 'Network effect across the whole community'],
              ].map(([a, b], i) => (
                <tr key={i}>
                  <td style={{ padding: '16px 24px', borderBottom: i < 5 ? '1px solid var(--light-gray)' : 'none', color: 'var(--gray)', fontSize: '15px' }} dangerouslySetInnerHTML={{ __html: a }} />
                  <td style={{ padding: '16px 24px', borderBottom: i < 5 ? '1px solid var(--light-gray)' : 'none', color: 'var(--dark-green)', fontWeight: 600, fontSize: '15px' }} dangerouslySetInnerHTML={{ __html: b }} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* BC EXPLAINER */}
      <section className="section" style={{ background: 'var(--mint)' }}>
        <div className="section-header center reveal">
          <div className="section-label">The Currency</div>
          <h2 className="section-title">What is a <span>Barter Credit (BC)?</span></h2>
        </div>
        <div className="bc-explainer reveal">
          <div className="bc-big">1 BC</div>
          <div className="bc-eq">=</div>
          <div className="bc-val">₹200 Community Value</div>
          <p style={{ color: 'var(--gray)', margin: '20px auto', maxWidth: '500px', fontSize: '15px' }}>
            Barter Credits are community currency earned by contributing time, skills, or goods. They can only be
            redeemed for products — <strong>never converted to cash</strong> (fully RBI compliant).
          </p>
          <div className="grid-4" style={{ maxWidth: '900px', margin: '0 auto', gap: '16px' }}>
            {[
              { e: '⏰', t: 'Time Donations', s: '2 hrs = 1 BC' },
              { e: '🤝', t: 'Barter Exchange', s: 'Per trade value' },
              { e: '👥', t: 'Referral Bonus', s: '2 BC per referral' },
              { e: '💎', t: 'Tier Bonus', s: '0–10 BC/month' },
            ].map((x) => (
              <div key={x.t} style={{ background: 'var(--off-white)', borderRadius: '10px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '28px', marginBottom: '8px' }}>{x.e}</div>
                <div style={{ fontWeight: 700, fontSize: '14px', color: 'var(--dark-green)' }}>{x.t}</div>
                <div style={{ fontSize: '13px', color: 'var(--gray)' }}>{x.s}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 BIG STEPS */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div className="section-header center reveal">
            <div className="section-label">The Process</div>
            <h2 className="section-title">Three Steps to <span>Community Wealth</span></h2>
          </div>

          {/* Step 1 */}
          <div className="big-step reveal">
            <div className="step-visual">
              <span className="emoji">⏰</span>
              <h3>Step 1 — Contribute</h3>
              <p>Donate your time, skills, or goods to bNg community activities. Every contribution gets logged via QR scan or admin verification.</p>
            </div>
            <div className="step-detail">
              <div className="section-label">Contribute</div>
              <h2>Give Your Time. <span style={{ color: 'var(--green)' }}>Any Skill Counts.</span></h2>
              <p>bNg accepts contributions in any form — teaching a child for 2 hours, repairing someone&apos;s cycle, farming organic produce, or attending a community camp.</p>
              {[
                { i: '📚', t: <><strong>Teaching &amp; Tutoring</strong> — Math, language, vocational skills</> },
                { i: '🔧', t: <><strong>Repairs &amp; Services</strong> — Cycles, electronics, appliances</> },
                { i: '🌾', t: <><strong>Farm Produce &amp; Goods</strong> — Organic vegetables, handmade items</> },
                { i: '💻', t: <><strong>Digital &amp; Professional</strong> — Design, accounting, legal help</> },
                { i: '🏥', t: <><strong>Healthcare &amp; Wellness</strong> — Medical camps, yoga sessions</> },
              ].map((d, i) => (
                <div key={i} className="detail-item">
                  <div className="detail-icon">{d.i}</div>
                  <div className="detail-text">{d.t}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 2 */}
          <div className="big-step reverse reveal">
            <div className="step-visual">
              <span className="emoji">🪙</span>
              <h3>Step 2 — Earn BCs</h3>
              <p>Every verified contribution is converted to Barter Credits and added to your digital wallet instantly. Track everything in your dashboard.</p>
            </div>
            <div className="step-detail">
              <div className="section-label">Earn</div>
              <h2>Your Wallet. Your <span style={{ color: 'var(--green)' }}>Community Wealth.</span></h2>
              <p>Barter Credits accumulate in your personal wallet. The more you contribute — and the higher your Green Rating — the faster your balance grows.</p>
              {[
                { i: '🪙', t: <><strong>Time Donations</strong> — ~1 BC per 2 hours of service</> },
                { i: '🔄', t: <><strong>Completed Barters</strong> — As agreed per listing (1–20 BC)</> },
                { i: '👥', t: <><strong>Referrals</strong> — 2 BC for every member you bring in (up to 9 levels)</> },
                { i: '💎', t: <><strong>Monthly Tier Bonuses</strong> — Bronze: 0 | Silver: 2 | Gold: 5 | Platinum: 10</> },
                { i: '⭐', t: <><strong>Green Rating Points</strong> — Higher rating unlocks bigger bonuses and redemptions</> },
              ].map((d, i) => (
                <div key={i} className="detail-item">
                  <div className="detail-icon">{d.i}</div>
                  <div className="detail-text">{d.t}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 3 */}
          <div className="big-step reveal">
            <div className="step-visual">
              <span className="emoji">☀️</span>
              <h3>Step 3 — Redeem</h3>
              <p>Exchange your BCs for real, life-changing products. Solar kits, EV cycles, organic produce, and startup kits — delivered to your door.</p>
            </div>
            <div className="step-detail">
              <div className="section-label">Redeem</div>
              <h2>Real Products. <span style={{ color: 'var(--green)' }}>Zero Cash.</span></h2>
              <p>Your accumulated Barter Credits can be redeemed for a growing catalogue of eco-friendly, high-value products that transform your everyday life.</p>
              <div className="grid-2" style={{ gap: '12px', marginTop: '16px' }}>
                {[
                  { e: '☀️', t: 'Solar Lamp Kit', p: '8 BC' },
                  { e: '🌱', t: 'Organic Kit', p: '5 BC' },
                  { e: '🚲', t: 'EV Cycle', p: '80 BC (Platinum)' },
                  { e: '🏭', t: 'Startup Kit', p: '30 BC (Gold+)' },
                ].map((r) => (
                  <div key={r.t} className="redeem-item">
                    <span className="redeem-emoji">{r.e}</span>
                    <div style={{ fontWeight: 700, fontSize: '14px', color: 'var(--dark-green)' }}>{r.t}</div>
                    <div style={{ fontSize: '13px', color: 'var(--green)', fontWeight: 700 }}>{r.p}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: 'var(--off-white)' }}>
        <div className="section-header center reveal">
          <div className="section-label">FAQs</div>
          <h2 className="section-title">Common <span>Questions</span></h2>
          <p className="section-sub">20 questions answered. Click to expand.</p>
        </div>
        <div style={{ maxWidth: '760px', margin: '0 auto' }} className="reveal">
          {[
            {
              q: 'Is bNg legal? Are Barter Credits like cryptocurrency?',
              a: 'Yes, bNg is a registered NGO (Reg. No. 869/2016, Telangana). Barter Credits are NOT cryptocurrency or cash equivalents — they are community exchange tokens used only within the bNg network and can NEVER be converted to money. This keeps us fully RBI compliant.',
            },
            {
              q: 'How is my time donation verified?',
              a: 'Every community camp and event has a QR code. You scan it when you arrive and again when you leave — the system logs your hours automatically. For peer barters, both parties confirm completion through the app, and a 5-star rating system keeps everyone accountable.',
            },
            {
              q: "What if I don't match with anyone in my area?",
              a: 'Our AI matching engine works across configurable exchange radii — from 2 km local to state-wide. Digital services (IT, online tutoring, accounting, design) have no geographic restriction at all. And you can always earn BCs through time donations at community camps, even without a direct barter match.',
            },
            {
              q: 'Can BCs be transferred between members?',
              a: 'Yes. Members can transfer BCs to each other using QR codes in the wallet section. All transfers are logged and visible to both parties for transparency. A small community-fund share (10–15%) is applied to each transfer — this goes back into camp costs, redemption stock, and volunteer awards.',
            },
            {
              q: 'How is bNg different from a regular NGO?',
              a: "Regular NGOs run on donations — donor gives, NGO spends, beneficiary receives. That's a one-way street. bNg is a circular economy: every member both contributes and receives. Nobody is a permanent beneficiary. Nobody is a permanent donor. Everyone is a contributor.",
            },
            {
              q: 'How does the referral / community growth system work?',
              a: 'Each member gets a unique referral link (e.g., mybng.net/join/YOURID). When someone joins through your link, you receive 2 Barter Credits as a community reward. There is zero money involved — no joining fee, no mandatory purchases, no cash payouts. The system simply rewards members who help grow the community.',
            },
            {
              q: 'What is the Green Rating system?',
              a: 'A gamified scoring system (0–500+ points) that tracks your contribution: barters completed, camps attended, trees planted, members invited, scheme applications helped, and so on. Tiers go Bronze → Silver → Gold → Platinum. Higher tiers unlock bigger monthly BC bonuses, priority matching, and exclusive redemptions like the EV cycle.',
            },
            {
              q: 'What can I redeem my BCs for?',
              a: 'The catalogue grows every quarter. Currently: solar lamp kits (8 BC), organic starter kits (5 BC), home solar setups (40 BC, Gold+), EV cycles (80 BC, Platinum only), MSME startup kits (30 BC, Gold+). All items are shipped within 3–5 business days of redemption.',
            },
            {
              q: "How do I know bNg won't run away with my data or contributions?",
              a: 'Every transaction is logged and auditable. Our community fund is published quarterly. The founder, Smt. Laxmi Sravanthi, and our NGO registration (869/2016) are both publicly verifiable. Member data is never sold. You can request data deletion anytime via Contact.',
            },
            {
              q: 'Do I need to be in Hyderabad to join?',
              a: 'No. bNg has members across 5 states already (TG, AP, KA, MH, TN). Any village or city with at least 5 committed members can open a local chapter. We train and onboard the chapter committee remotely.',
            },
            {
              q: 'How much time do I need to contribute?',
              a: 'Minimum: 2 hours per month. That earns you 1 BC (₹200 community value). Most active members contribute 10–20 hours/month. You choose your own pace.',
            },
            {
              q: "Can companies (CSR) partner with bNg?",
              a: "Yes. We accept CSR funding specifically for infrastructure (camps, training, redemption stock) — not for cash disbursement to members. Partners get transparent reporting, audited impact metrics, and direct community engagement. Apply via the Join page → CSR Partner tab.",
            },
            {
              q: 'What is a Barter Mela?',
              a: 'A physical community event where members bring goods and services to exchange directly. Think weekly farmers market, but for everything — tailoring, tuition, tools, produce, repairs. Barter Melas happen at every chapter monthly and are the physical complement to the online Exchange.',
            },
            {
              q: 'Can I earn BCs by teaching online?',
              a: 'Absolutely. Online tuition, coding bootcamps, language lessons, design workshops — anything digital that benefits another member counts. Both sides confirm completion, and BC is credited automatically.',
            },
            {
              q: 'Is there a language barrier? I only speak Telugu / Hindi.',
              a: 'The whole bNg network operates primarily in Telugu and Hindi. The website supports language toggling (coming soon for full content — currently English with regional phrases). Our WhatsApp support is fluent in Telugu, Hindi, and English.',
            },
            {
              q: 'What is Gram Swaraj and why does bNg talk about it?',
              a: "Gram Swaraj is Gandhi's idea of the self-reliant village — every village produces what it needs, exchanges surplus with neighbours, and depends on no central authority. bNg is a modern, digital-first implementation of that vision: a barter network that makes self-reliance practical at village scale.",
            },
            {
              q: 'Will my BCs expire?',
              a: "BCs don't expire. They stay in your wallet until you redeem them or transfer them. However, we encourage active rotation — idle wallets don't help the community, and our Green Rating rewards activity.",
            },
            {
              q: 'Can I lose my BCs?',
              a: "Only through redemption, transfer, or if your account is suspended for violation of community guidelines (e.g., fake listings, abusive behaviour towards other members). We've had to suspend fewer than 10 accounts in 10 years.",
            },
            {
              q: 'How do I get started right now?',
              a: 'Click "Join Free", fill the 2-minute form, and your BC wallet activates instantly. Your first listing or first camp attendance earns you your first BC within days. No wait, no payment, no catch.',
            },
            {
              q: "What happens if I'm unhappy with a barter I completed?",
              a: 'Every completed barter has a 5-star rating system. Both parties rate each other. Low ratings trigger moderator review. Serious disputes (e.g., goods not delivered) can be escalated — the BC transfer is held in escrow for 48 hours after confirmation for exactly this reason.',
            },
          ].map((f, i) => (
            <div key={i} className="faq-item accordion-item">
              <div className="accordion-header">
                {f.q}
                <i className="fas fa-chevron-down accordion-icon"></i>
              </div>
              <div className="accordion-body">
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '80px 5%', background: 'linear-gradient(135deg,var(--green),var(--dark-green))', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(28px,4vw,48px)', color: 'white', fontWeight: 900, marginBottom: '16px' }}>
          Ready to <span style={{ color: 'var(--amber)' }}>Start Earning?</span>
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '18px', marginBottom: '36px' }}>
          Registration is free. Your BC wallet opens instantly. No money needed — ever.
        </p>
        <Link href="/join" className="btn btn-primary btn-lg">
          <i className="fas fa-rocket"></i> Register Free Now
        </Link>
      </section>
    </>
  );
}
