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
          <p className="section-sub">40 questions answered, grouped by topic. Click any to expand.</p>
        </div>
        <div style={{ maxWidth: '780px', margin: '0 auto' }} className="reveal">
          {[
            { cat: 'General', q: 'Is bNg legal? Are Barter Credits like cryptocurrency?', a: 'Yes, bNg is a registered NGO (Reg. No. 869/2016, Telangana). Barter Credits are NOT cryptocurrency or cash equivalents — they are community exchange tokens used only within the bNg network and can NEVER be converted to money. This keeps us fully RBI compliant.' },
            { cat: 'General', q: 'How is bNg different from a regular NGO?', a: "Regular NGOs run on donations — donor gives, NGO spends, beneficiary receives. That's a one-way street. bNg is a circular economy: every member both contributes and receives. Nobody is a permanent beneficiary. Nobody is a permanent donor. Everyone is a contributor." },
            { cat: 'General', q: 'What does it mean that bNg is a registered NGO and why does it matter for members?', a: 'bNg is registered under the AP Societies Registration Act, Reg. No. 869/2016. This makes us a legal entity that can hold bank accounts, sign contracts, and receive grants. We file annual returns, hold a CA audit, and publish results in our Annual Impact Report. For members: it means your contributions are protected by a legal framework, not an informal WhatsApp group.' },
            { cat: 'General', q: 'Do I need to be in Hyderabad to join?', a: 'No. bNg has members across 5 states already (TG, AP, KA, MH, TN). Any village or city with at least 5 committed members can open a local chapter. We train and onboard the chapter committee remotely.' },
            { cat: 'General', q: 'How much time do I need to contribute?', a: 'Minimum: 2 hours per month. That earns you 1 BC (₹200 community value). Most active members contribute 10–20 hours/month. You choose your own pace.' },
            { cat: 'Panchatantra Wings', q: 'What is the Aryabhatta Wing and why is it named after Aryabhatta?', a: 'The Aryabhatta Wing is bNg\u2019s technology and AI division — named after India\u2019s greatest mathematician and astronomer (476 CE). The Wing owns the bNg website and mobile app, the AI barter matching engine, the QR attendance system, the Vighnana Vahini mobile labs, and the rural BPO programme. Like Aryabhatta did for mathematics, this wing makes complex community exchange precise, trackable, and scalable through technology.' },
            { cat: 'Panchatantra Wings', q: 'What is the Karna Wing and who is the ideal person to join it?', a: 'The Karna Wing is bNg\u2019s Barter Exchange division — named after the Mahabharata warrior known for inexhaustible generosity. It runs all physical Barter Melas, the online exchange, BC issuance and catalogue management, and the surplus goods programme. Ideal members: anyone with a clear skill or product to offer — farmer, mechanic, tailor, cook, teacher — who wants to run community exchange events.' },
            { cat: 'Panchatantra Wings', q: 'What does the Chanakya Wing do and why is financial transparency its core value?', a: 'The Chanakya Wing is bNg\u2019s economics and finance division — named after Kautilya, ancient India\u2019s master economist. It manages the corpus, operations, CSR partnerships, scheme facilitation, and annual CA audit. Transparency is core because bNg\u2019s credibility depends entirely on members trusting that their time and BCs will be honoured. Two-account system, joint signatories, public audit reports — no exceptions.' },
            { cat: 'Panchatantra Wings', q: 'What is the Vivekananda Wing and how does it connect to Agnisveer veterans?', a: "The Vivekananda Wing is bNg\u2019s youth and energy division. Its Agnisveer connection: when 4-year service veterans return to civilian life, ~75% need a path forward. They are disciplined, fit, team-oriented — ideal community leaders. bNg recruits them as Disaster Response Team leaders, adventure programme coordinators, chapter coordinators, and Startup Kit recipients leveraging their military-adjacent skills." },
            { cat: 'Panchatantra Wings', q: 'What is the Jai Bharat Seva Sadan wing and why do women lead every chapter?', a: 'Jai Bharat is bNg\u2019s direct community service wing — health camps, tree plantation, blood donation, Gram Swaraj, women\u2019s empowerment. Women lead every Seva Sadan chapter because service to community has historically been women\u2019s domain in India. The Seva Adhyaksha (Service President) of every We Five council is required to be a woman. Nari Shakti Circles are among the highest-participation events.' },
            { cat: 'Panchatantra Wings', q: 'Can a member contribute to more than one wing simultaneously?', a: 'Yes — encouraged. Wings are activity categories, not exclusive memberships. A doctor running medical camps (Jai Bharat) can also mentor a Startup Kit recipient (Chanakya) and post digital services (Karna). Multi-wing contributors typically accumulate Green Rating points faster.' },
            { cat: 'Panchatantra Wings', q: 'What is the Vighnana Vahini mobile lab?', a: 'Vighnana Vahini ("Knowledge Vehicle" in Telugu) is a solar-powered mobile skill lab — a vehicle equipped with computers, internet, training equipment, and a bNg facilitator — that visits villages too remote for a fixed chapter. Run by the Aryabhatta Wing. Vision: 21,870 vans, one per mandal across India. Each costs ₹8–12 lakh and is funded through the PPPP model.' },
            { cat: 'Nari Shakti', q: 'Why is bNg described as a women-led organisation?', a: 'bNg is women-led in governance, founding, and operations. Every chapter\u2019s We Five council requires minimum 3 women in 5 positions. The co-founder is Smt. Seetha Nettem, Secretary & Co-Founder since 2016. Nari Shakti Circles are organised and run by women. Startup Kits prioritise women-led households when demand exceeds supply.' },
            { cat: 'Nari Shakti', q: 'What is a Nari Shakti Circle and how does it work?', a: 'A women-only barter exchange session held monthly in each chapter — like a Barter Mela but exclusively for women members, creating a safe space. Process: pre-register offer + need, attend 2-hour session, QR check-in for time donation BCs, exchanges confirmed on phones, plus a "skill spotlight" where one woman teaches all attendees a skill. Average attendance: 15–25 women per Circle per month.' },
            { cat: 'Nari Shakti', q: 'How does bNg help a homemaker convert her daily skills into BCs?', a: 'Step 1: Register on app (5 minutes, OTP). Step 2: Open Barter Exchange and post a listing — "I offer 10 homemade pickles (500g each) — 2 BC each. I need tailoring for 2 blouses." Step 3: A member accepts. Deliver at next Barter Mela, both confirm via QR, BCs credited. Step 4: Green Rating rises with each exchange. At Silver, you earn +2 BC bonus monthly. Within 6 months, Gold tier unlocks Startup Kit redemption — launch a home enterprise.' },
            { cat: 'Nari Shakti', q: 'What skill categories are most popular among women members?', a: 'Top 7 categories from bNg data: (1) Home-cooked food and traditional recipes (highest demand), (2) Tailoring and stitching, (3) Childcare and tuition, (4) Mehendi and beauty services, (5) Organic farming and produce, (6) Handicrafts (lowest supply, highest unit BC value), (7) Homecare support. All seven fulfil genuine daily needs that members would otherwise pay cash for.' },
            { cat: 'Nari Shakti', q: 'How does the Women\u2019s Startup Priority work — who decides and how?', a: 'When Startup Kit demand exceeds supply, the Procurement Officer applies: (1) Women-led households first — household where the primary bNg member is a woman. (2) Within priority: ranked by Green Rating score (highest first). (3) Remaining kits go to all others by Green Rating. This is a permanent board resolution, not a temporary measure. Published publicly so all members understand the system.' },
            { cat: 'Nari Shakti', q: 'Can men be part of the Nari Shakti programme?', a: 'The Nari Shakti Circle (women-only session) is exclusively for women — that\u2019s its defining feature. But Nari Shakti as a principle is for everyone. Men: encourage your female family to join, fund/organise Circle events without attending the session, list services women need (delivery, equipment fixing), offer MSME mentorship to women starting enterprises. Women lead it; the community supports it.' },
            { cat: 'BC & Barter', q: 'How is my time donation verified?', a: 'Every community camp and event has a QR code. You scan on arrival and on departure — the system logs your hours automatically. For peer barters, both parties confirm completion through the app, and a 5-star rating system keeps everyone accountable.' },
            { cat: 'BC & Barter', q: "What if I don't match with anyone in my area?", a: 'Our AI matching engine works across configurable exchange radii — from 2 km local to state-wide. Digital services (IT, online tutoring, accounting, design) have no geographic restriction at all. And you can always earn BCs through time donations at community camps, even without a direct barter match.' },
            { cat: 'BC & Barter', q: 'Can BCs be transferred between members?', a: 'Yes. Members can transfer BCs to each other using QR codes in the wallet section. All transfers are logged and visible to both parties for transparency. A small community-fund share (10–15%) is applied to each transfer — this goes back into camp costs, redemption stock, and volunteer awards.' },
            { cat: 'BC & Barter', q: 'If I have a skill but don\u2019t know what BC value to set, what is the process?', a: 'The bNg app has a built-in BC Value Suggester. Step 1 — Select category (e.g., Services → Tailoring). Step 2 — Write description. Step 3 — System suggests a BC value based on category range, regional index, and median of last 20 completed barters in that category within 50km. Step 4 — Accept, go higher, or go lower (1 BC minimum). Start lower if unsure: more matches build your rating faster.' },
            { cat: 'BC & Barter', q: 'What is the difference between a Time Donation and a Barter Exchange?', a: 'Time Donation: attend a camp, scan QR at entry/exit, system credits 1 BC per 2 hours automatically. No matching needed. NO platform commission. Barter Exchange: list an offer, another member accepts, both deliver and confirm via QR, agreed BCs transfer from their wallet to yours minus a 12% commission. Both earn Green Rating points (1 pt/hr time donation, 2 pts per completed barter).' },
            { cat: 'BC & Barter', q: 'Can I barter with someone in a different city or state?', a: 'Physical goods — local within your chosen radius. Digital and knowledge services — nationwide, no geographic restriction. A teacher in Hyderabad can tutor a student in Delhi. A designer in Chennai can create a logo for a Mumbai startup. Set radius to "Digital / Nationwide" when posting. ~30% of all current bNg exchanges are digital-nationwide and growing fastest.' },
            { cat: 'BC & Barter', q: 'What happens if a barter falls through after I delivered?', a: 'You have 48 hours to file a dispute from expected completion. Provide evidence: listing description, dates, photos, in-app chat. Karna Wing moderator reviews within 72 hours. If delivery is proven, BC value is credited from a moderation reserve fund — the other party\u2019s wallet is debited and they get a strike. Three strikes = account suspension. Always confirm in-app, don\u2019t rely on informal WhatsApp.' },
            { cat: 'BC & Barter', q: 'Is there a limit to how many BCs I can earn in a month?', a: 'No cap on your own contributions: own barters and own time donations are uncapped. Tier bonus is fixed (Bronze 0, Silver 2, Gold 5, Platinum 10 BC/month). Network earnings (commission flowing up from referred members\u2019 barters) are capped at 50 BC/month — the system rewards contribution, not seniority.' },
            { cat: 'BC & Barter', q: 'Will my BCs expire? Can I lose them?', a: "BCs don\u2019t expire — they stay in your wallet until redeemed or transferred. You only lose BCs through redemption, transfer, or account suspension for community-guideline violations (fake listings, fraud, abuse). We've suspended fewer than 10 accounts in 10 years." },
            { cat: 'BC & Barter', q: 'What can I redeem my BCs for?', a: 'Currently: solar lamp kits (8 BC), organic starter kits (5 BC), home solar setups (40 BC, Gold+), EV cycles (80 BC, Platinum only), MSME startup kits (30 BC, Gold+). Catalogue grows quarterly. All items shipped within 3–5 days of redemption.' },
            { cat: 'Membership', q: 'What documents do I need to register?', a: 'Zero documents. Registration needs only: name, mobile number (for OTP), state and district, primary skill category. No Aadhaar, no ID upload, no income certificate. By design — bNg includes daily wage workers, farmers, homemakers who may not have a complete document set. Scheme applications (PM Suryaghar etc) need scheme-specific documents at that stage only.' },
            { cat: 'Membership', q: 'How does the referral system work?', a: 'You receive a unique link: mybng.net/join/YOURMEMBERID. Share via WhatsApp, Instagram, or in person. When someone joins through your link and completes their first verified activity, you earn 2 BC referral bonus. As they continue exchanging, a fraction of commission flows up to you across 9 levels of your network — capped at 50 BC/month. Rewards community building, not passive recruitment.' },
            { cat: 'Membership', q: 'How do I get started right now?', a: 'Click "Join Free", fill the 2-minute form, your BC wallet activates instantly. Your first listing or first camp attendance earns your first BC within days. No wait, no payment, no catch.' },
            { cat: 'Green Rating', q: 'What is the Green Rating system?', a: 'A 4-tier scoring system: Bronze (0–50 pts), Silver (51–150), Gold (151–300), Platinum (300+). You earn points for barters completed, hours donated, trees planted, blood donated, camps attended. Tier determines monthly BC bonus, redemption eligibility, and We Five eligibility (Gold+ to stand). Score never resets — cumulative for life.' },
            { cat: 'Green Rating', q: 'What is the fastest way to go from Bronze to Silver?', a: 'Combine: Blood donation (10 pts in one action) + 2 camps (6 pts) + 5 barters (10 pts) + 2 trees (4 pts) + 1 referral (5 pts) = 35 pts in your first month. Add time donation hours from camp attendance and you cross Silver (51 pts) in 6–8 weeks of active participation.' },
            { cat: 'Green Rating', q: 'What is the organ donation pledge and how do I register?', a: 'A commitment to donate organs after death — registered at India\u2019s national organ registry. Process: (1) Go to notto.abdm.gov.in. (2) Register with name + Aadhaar + organs to donate. (3) Download Donor Card PDF. (4) Upload to bNg dashboard → Green Rating → Upload Certificate. (5) Verified within 24 hours. (6) 20 Green Rating points credited — highest single-action score in the system. Can save up to 8 lives. Pure Niswardhatha.' },
            { cat: 'Technology', q: 'How does the QR check-in system work at camps?', a: 'Every event has a unique QR generated 48 hours before. On arrival: open bNg app, scan QR — arrival time recorded. On departure: scan again — departure time recorded. Within 24 hours: 1 BC per 2 hours + 3 Green Rating points credited. Offline mode: scans store locally and sync when connectivity returns. Forgot to scan out: log departure manually within 6 hours, admin reviews before crediting.' },
            { cat: 'Technology', q: 'Can I use bNg without a smartphone?', a: 'Yes, with limitations. Alternatives: (1) Vighnana Vahini van — devices on-site for registration and wallet access. (2) Coordinator-assisted registration — Chapter Coordinator registers you manually using the admin panel. (3) QR scans done on coordinator\u2019s device on your behalf. (4) Printed wallet statement at every Barter Mela. No member excluded due to digital divide.' },
            { cat: 'Technology', q: 'Is there a language barrier? I only speak Telugu / Hindi.', a: 'The whole bNg network operates primarily in Telugu and Hindi. The website supports language toggling (rolling out in stages). Our WhatsApp support is fluent in Telugu, Hindi, and English. The Aryabhatta AI Chatbot helps rural members use the platform without English literacy.' },
            { cat: 'Governance', q: 'What is the We Five and how is it different from a regular NGO board?', a: '5 elected members run each local chapter: Seva Adhyaksha, Vyapar Pramukh, Yuva Neta, Gyan Pradhan, Nidhi Rakshak. Differences from a regular board: (1) Elected, not appointed — Silver tier members vote, Gold tier stands. (2) Community-accountable — answer to chapter members, not a distant HQ. (3) Performance floor — must maintain Gold tier or face replacement. (4) Term limits — 2 years, max 2 consecutive. (5) Min 3 of 5 must be women.' },
            { cat: 'Governance', q: 'Can a politician join bNg or the We Five?', a: 'Politicians and political party office-bearers can join bNg as regular members — contribute, barter, earn BCs like everyone else. But they are explicitly prohibited from holding any We Five governance position. This is in bNg\u2019s founding MOA and enforced without exception. The reason: bNg\u2019s power is being apolitical — trusted across the political spectrum. We align with national development goals (Aatmanirbhar Bharat, PM Suryaghar, Gram Swaraj), never with political parties.' },
            { cat: 'Governance', q: 'How does bNg ensure money is not misused?', a: 'Three layers: (1) Two-account system — Corpus (products) and Operations (salaries) completely separate, can\u2019t move between them without board resolution. (2) Joint signatory — corpus payments need 2 of 3 designated signatories; no single person, including the founder, can access alone. (3) Annual CA audit — independent, results published in Annual Impact Report. Any irregularity triggers mandatory corrective action. The Nidhi Rakshak (Fund Guardian) of every chapter\u2019s We Five is the community\u2019s elected financial watchdog.' },
            { cat: 'Governance', q: 'What is Gram Swaraj and why does bNg talk about it?', a: "Gram Swaraj — village self-rule — was Mahatma Gandhi's vision: every village producing what it needs, exchanging surplus with neighbours, depending on no central authority. bNg is a digital-first implementation of that vision. Every Barter Mela, every BC transaction, every solar installation is a step toward villages that need no charity — only community. See /causes#gram-swaraj for the full programme." },
          ].map((f, i) => (
            <div key={i} className="faq-item accordion-item">
              <div className="accordion-header">
                <span style={{ display: 'flex', flexDirection: 'column', textAlign: 'left', flex: 1 }}>
                  <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '1.5px', color: 'var(--green)', textTransform: 'uppercase', marginBottom: '4px' }}>
                    {f.cat}
                  </span>
                  <span>{f.q}</span>
                </span>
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
