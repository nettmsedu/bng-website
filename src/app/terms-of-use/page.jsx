import Link from 'next/link';

export const metadata = {
  title: 'Terms of Use — bNg Barter & Green Foundation',
  description:
    'The community standards and platform rules for using the bNg barter exchange. Plain English.',
};

export default function TermsOfUsePage() {
  return (
    <>
      <section className="page-hero">
        <div>
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <span>Terms of Use</span>
          </div>
          <h1>Terms of <span>Use</span></h1>
          <p>The community standards that keep our barter economy fair and trustworthy for everyone.</p>
        </div>
      </section>

      <section className="section" style={{ background: 'white' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <p style={{ fontSize: '14px', color: 'var(--gray)', marginBottom: '36px' }}>
            <strong>Last updated:</strong> April 2026 &nbsp;·&nbsp;
            <strong>Effective:</strong> April 25, 2026
          </p>

          <p style={{ fontSize: '16px', color: 'var(--dark)', lineHeight: 1.8, marginBottom: '32px' }}>
            By registering as a member of bNg — Barter &amp; Green Foundation (NGO Reg. No. 869/2016) —
            you agree to the standards below. These exist to keep the barter economy honest, fair, and
            useful for every member.
          </p>

          {[
            {
              h: '1. About Barter Credits (BCs)',
              b: (
                <ul style={{ paddingLeft: '24px', listStyle: 'disc' }}>
                  <li>Barter Credits are <strong>community exchange credits</strong> — not currency, not cryptocurrency, not securities.</li>
                  <li>BCs <strong>cannot be converted to cash</strong> under any circumstance.</li>
                  <li>BCs <strong>cannot be transferred outside the bNg platform</strong>.</li>
                  <li>BCs are issued, tracked, and redeemed only within the bNg ecosystem.</li>
                  <li>If your account is closed (by you or by us), unused BCs are donated to the community corpus.</li>
                </ul>
              ),
            },
            {
              h: '2. Member obligations',
              b: (
                <ul style={{ paddingLeft: '24px', listStyle: 'disc' }}>
                  <li>Maintain a <strong>minimum of 2 contributions per month</strong> (barter or time donation) to keep your account active.</li>
                  <li>Provide <strong>honest, accurate descriptions</strong> on every listing — photos must match the actual item or service.</li>
                  <li>Honour every barter you commit to — backing out after a match without good reason results in a strike.</li>
                  <li>Treat other members with respect on the platform and during physical exchanges.</li>
                </ul>
              ),
            },
            {
              h: '3. Listing conduct',
              b: (
                <ul style={{ paddingLeft: '24px', listStyle: 'disc' }}>
                  <li>No misleading descriptions, false claims, or photoshopped images of items.</li>
                  <li>No cash transactions on the platform — bNg is strictly barter, no money changes hands.</li>
                  <li>Disputes must be raised within <strong>48 hours</strong> of the expected completion time.</li>
                  <li>You must respond to interested members within 72 hours of their interest.</li>
                  <li>Listings expire after 30 days and can be re-posted if still valid.</li>
                </ul>
              ),
            },
            {
              h: '4. Prohibited behaviour',
              b: (
                <>
                  <p style={{ marginBottom: '14px' }}>The following lead to <strong>immediate, permanent ban</strong>:</p>
                  <ul style={{ paddingLeft: '24px', listStyle: 'disc' }}>
                    <li>Creating multiple or fake accounts</li>
                    <li>Coordinated fraud (e.g. fake exchanges to inflate Green Rating)</li>
                    <li>Harassment, threats, or abuse of other members</li>
                    <li>Posting illegal items or services</li>
                    <li>Attempting to extract cash payments from members under any pretext</li>
                    <li>Misrepresenting yourself as a bNg official, We Five member, or wing leader if you are not</li>
                  </ul>
                </>
              ),
            },
            {
              h: '5. Three-strikes policy',
              b: (
                <p>
                  Lesser violations (no-shows after matches, late confirmations, mispriced listings) follow
                  a three-strikes system. Each strike is reviewed by your chapter&apos;s Karna Wing
                  moderator. After three strikes within 6 months, your account is suspended for 30 days.
                  Repeated suspensions result in permanent removal.
                </p>
              ),
            },
            {
              h: '6. Dispute resolution',
              b: (
                <>
                  <p style={{ marginBottom: '14px' }}>If a barter goes wrong:</p>
                  <ul style={{ paddingLeft: '24px', listStyle: 'disc' }}>
                    <li>File a dispute within 48 hours through the in-app dispute form</li>
                    <li>Provide evidence: chat history, photos, listing description</li>
                    <li>Karna Wing moderator reviews within 72 hours</li>
                    <li>If delivery is proven, BC value is credited from the moderation reserve fund</li>
                    <li>Repeated bad-faith disputes also count as strikes against the filer</li>
                  </ul>
                </>
              ),
            },
            {
              h: '7. Platform limitation',
              b: (
                <p>
                  bNg facilitates connections between members but is not a party to any individual
                  exchange. <strong>bNg is not liable</strong> for the quality, safety, or fitness for
                  purpose of goods and services exchanged between members beyond the dispute resolution
                  process described above. Members exchange at their own discretion and accept the
                  inherent risks of peer-to-peer transactions.
                </p>
              ),
            },
            {
              h: '8. Account suspension or removal',
              b: (
                <p>
                  bNg reserves the right to suspend or terminate accounts that violate these terms,
                  threaten member safety, or undermine community trust. Decisions are made by the
                  chapter&apos;s We Five committee with appeal rights to the central Chanakya Wing.
                </p>
              ),
            },
            {
              h: '9. Changes to these terms',
              b: (
                <p>
                  bNg may update these terms with reasonable notice. Members are notified via WhatsApp
                  and a website banner at least 14 days before changes take effect. Continued use after
                  notification is taken as acceptance.
                </p>
              ),
            },
            {
              h: '10. Governing law',
              b: (
                <p>
                  These terms are governed by the laws of India. Any dispute that cannot be resolved
                  through bNg&apos;s internal process is subject to the exclusive jurisdiction of courts
                  in <strong>Hyderabad, Telangana</strong>.
                </p>
              ),
            },
            {
              h: '11. Contact',
              b: (
                <p>
                  For questions about these terms:
                  <br />
                  <strong>Email:</strong>{' '}
                  <a href="mailto:mybng.net@gmail.com" style={{ color: 'var(--green)', fontWeight: 600 }}>
                    mybng.net@gmail.com
                  </a>
                  <br />
                  <strong>Address:</strong> 8-2-172, Flat No. 101, Punjagutta, Hyderabad, Telangana — 500082
                </p>
              ),
            },
          ].map((s, i) => (
            <div key={i} style={{ marginBottom: '36px' }}>
              <h2 style={{ fontSize: '20px', color: 'var(--dark-green)', marginBottom: '14px', fontFamily: 'Poppins' }}>
                {s.h}
              </h2>
              <div style={{ fontSize: '15px', color: 'var(--dark)', lineHeight: 1.8 }}>{s.b}</div>
            </div>
          ))}

          <div style={{ background: 'var(--mint)', borderRadius: 'var(--radius)', padding: '24px', marginTop: '40px', borderLeft: '4px solid var(--green)' }}>
            <strong style={{ color: 'var(--dark-green)' }}>The simple version:</strong>{' '}
            <span style={{ color: 'var(--dark)' }}>
              Be honest. Honour your commitments. Treat others as you want to be treated. The system
              works when everyone plays fair.
            </span>
          </div>

          <div style={{ marginTop: '40px', textAlign: 'center', fontSize: '13px', color: 'var(--gray)' }}>
            See also:{' '}
            <Link href="/privacy-policy" style={{ color: 'var(--green)', fontWeight: 600 }}>Privacy Policy</Link>{' '}
            ·{' '}
            <Link href="/contact" style={{ color: 'var(--green)', fontWeight: 600 }}>Contact bNg</Link>
          </div>
        </div>
      </section>
    </>
  );
}
