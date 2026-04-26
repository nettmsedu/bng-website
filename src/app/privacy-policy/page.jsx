import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy — bNg Barter & Green Foundation',
  description:
    "How bNg collects, uses, and protects member data. We don't sell your data. Ever.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="page-hero">
        <div>
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <span>Privacy Policy</span>
          </div>
          <h1>Privacy <span>Policy</span></h1>
          <p>How we collect, use, and protect your data. Plain English. No hidden clauses.</p>
        </div>
      </section>

      <section className="section" style={{ background: 'white' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <p style={{ fontSize: '14px', color: 'var(--gray)', marginBottom: '36px' }}>
            <strong>Last updated:</strong> April 2026 &nbsp;·&nbsp;
            <strong>Effective:</strong> April 25, 2026
          </p>

          <p style={{ fontSize: '16px', color: 'var(--dark)', lineHeight: 1.8, marginBottom: '32px' }}>
            bNg — Barter &amp; Green Foundation (NGO Reg. No. 869/2016) takes member privacy seriously.
            This page explains exactly what we collect, how we use it, what we don&apos;t do with it, and
            the rights you have over your own data.
          </p>

          {[
            {
              h: '1. What we collect',
              b: (
                <ul style={{ paddingLeft: '24px', listStyle: 'disc' }}>
                  <li>Your <strong>name</strong></li>
                  <li>Your <strong>mobile phone number</strong> (for OTP verification and barter notifications)</li>
                  <li>Your <strong>state and district</strong> (for matching you with nearby members and chapters)</li>
                  <li>Your <strong>skill declaration</strong> (the categories you offer or need)</li>
                  <li>Your <strong>barter history</strong> (listings posted, exchanges completed, ratings)</li>
                  <li>Your <strong>Green Rating score</strong> (contributions, camps attended, points earned)</li>
                </ul>
              ),
            },
            {
              h: '2. What we do NOT collect',
              b: (
                <ul style={{ paddingLeft: '24px', listStyle: 'disc' }}>
                  <li>Aadhaar numbers</li>
                  <li>Bank account details</li>
                  <li>Any government ID numbers</li>
                  <li>Income or financial records</li>
                  <li>Browsing history outside the bNg platform</li>
                  <li>Location tracking (we use district-level only, never GPS)</li>
                </ul>
              ),
            },
            {
              h: '3. How we use your data',
              b: (
                <ul style={{ paddingLeft: '24px', listStyle: 'disc' }}>
                  <li>Matching you with members for barter exchanges</li>
                  <li>Managing your Barter Credit (BC) wallet and transaction history</li>
                  <li>Tracking attendance at community events and camps</li>
                  <li>Sending you WhatsApp notifications (with your explicit consent at registration)</li>
                  <li>Generating aggregate impact reports (no individual data shared)</li>
                </ul>
              ),
            },
            {
              h: '4. Who we share with',
              b: (
                <p>
                  <strong>No third parties.</strong> We do not sell, rent, license, or share member data
                  with any company, advertiser, data broker, or external party. Ever. The only people who
                  see your data are bNg&apos;s authorised volunteers and We Five committee members in your
                  chapter — and only the parts they need to facilitate exchanges.
                </p>
              ),
            },
            {
              h: '5. Your rights',
              b: (
                <>
                  <p style={{ marginBottom: '14px' }}>You have the right to:</p>
                  <ul style={{ paddingLeft: '24px', listStyle: 'disc', marginBottom: '14px' }}>
                    <li>
                      <strong>Download your data</strong> — email{' '}
                      <a href="mailto:mybng.net@gmail.com" style={{ color: 'var(--green)', fontWeight: 600 }}>
                        mybng.net@gmail.com
                      </a>{' '}
                      with subject &ldquo;Data Download Request&rdquo;. We respond within 7 days.
                    </li>
                    <li>
                      <strong>Request deletion</strong> — 30-day verification process. Any unused
                      Barter Credits in your wallet are donated to the community corpus on deletion.
                    </li>
                    <li>
                      <strong>Correct your data</strong> — most fields are editable in your dashboard
                      under &ldquo;My Profile&rdquo;.
                    </li>
                    <li>
                      <strong>Withdraw WhatsApp consent</strong> — toggle off in dashboard settings, takes
                      effect within 24 hours.
                    </li>
                  </ul>
                </>
              ),
            },
            {
              h: '6. Cookies',
              b: (
                <p>
                  We use minimal session cookies for keeping you logged in. We do not use tracking cookies,
                  advertising cookies, or third-party analytics that profile you. Google Analytics 4 is
                  used for aggregate page-view counts only — IP addresses are anonymised.
                </p>
              ),
            },
            {
              h: '7. Data retention',
              b: (
                <p>
                  Active member data is retained while your account is active. After deletion request,
                  data is purged within 30 days from primary databases and 90 days from backups.
                  Aggregate, anonymised statistics (member counts, total barters, etc.) are retained
                  permanently for impact reporting.
                </p>
              ),
            },
            {
              h: '8. Children',
              b: (
                <p>
                  bNg membership is for individuals 18 and older. If you are between 15 and 18 and want
                  to participate in skill training programs (PMKVY), a parent or guardian must register
                  on your behalf.
                </p>
              ),
            },
            {
              h: '9. Changes to this policy',
              b: (
                <p>
                  We notify members of any material change via WhatsApp and via a banner on the website.
                  Continued use after notification is taken as acceptance of the updated policy.
                </p>
              ),
            },
            {
              h: '10. Contact us',
              b: (
                <p>
                  Questions, concerns, or requests:
                  <br />
                  <strong>Email:</strong>{' '}
                  <a href="mailto:mybng.net@gmail.com" style={{ color: 'var(--green)', fontWeight: 600 }}>
                    mybng.net@gmail.com
                  </a>
                  <br />
                  <strong>Address:</strong> 8-2-172, Flat No. 101, Punjagutta, Hyderabad, Telangana — 500082
                  <br />
                  <strong>Registration:</strong> NGO Reg. No. 869/2016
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
            <strong style={{ color: 'var(--dark-green)' }}>Our pledge:</strong>{' '}
            <span style={{ color: 'var(--dark)' }}>
              bNg was founded on the principle of dignity. That extends to your data. We treat your
              information with the same care and accountability we expect from members in their barters.
            </span>
          </div>

          <div style={{ marginTop: '40px', textAlign: 'center', fontSize: '13px', color: 'var(--gray)' }}>
            See also:{' '}
            <Link href="/terms-of-use" style={{ color: 'var(--green)', fontWeight: 600 }}>Terms of Use</Link>{' '}
            ·{' '}
            <Link href="/contact" style={{ color: 'var(--green)', fontWeight: 600 }}>Contact bNg</Link>
          </div>
        </div>
      </section>
    </>
  );
}
