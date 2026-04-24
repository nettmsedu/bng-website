'use client';

import Link from 'next/link';
import { useState } from 'react';
import { showToast } from '@/lib/toast';
import Auth from '@/lib/auth';

const NAV = [
  { section: 'Main' },
  { id: 'overview', icon: 'fa-home', label: 'Overview' },
  { id: 'wallet', icon: 'fa-wallet', label: 'BC Wallet', badge: 3 },
  { id: 'barters', icon: 'fa-exchange-alt', label: 'My Barters' },
  { section: 'Contributions' },
  { id: 'donations', icon: 'fa-clock', label: 'Time Donations' },
  { id: 'greenrating', icon: 'fa-star', label: 'Green Rating' },
  { section: 'Community' },
  { id: 'network', icon: 'fa-network-wired', label: 'My Network' },
  { id: 'redeem', icon: 'fa-gift', label: 'Redeem BCs' },
  { section: 'Account' },
  { id: 'profile', icon: 'fa-user', label: 'My Profile' },
  { id: 'notifications', icon: 'fa-bell', label: 'Notifications', badge: 5 },
];

export default function DashboardPage() {
  const [panel, setPanel] = useState('overview');
  const [barterTab, setBarterTab] = useState(0);
  const [checks, setChecks] = useState({ c1: true, c2: true, c3: false, c4: false, c5: false, c6: false });

  const toggleCheck = (k) => {
    setChecks((p) => ({ ...p, [k]: !p[k] }));
    showToast(!checks[k] ? 'Action logged! +10 Green Rating points' : 'Action unmarked', 'success');
  };

  return (
    <>
      {/* Dashboard Navbar (replaces public one) */}
      <nav className="navbar">
        <Link className="nav-logo" href="/">
          <div className="nav-logo-box">bN</div>
          <div className="nav-logo-text">
            <span>bNg</span>
            <small>Barter &amp; Green Foundation</small>
          </div>
        </Link>
        <div className="nav-links">
          <Link href="/barter-exchange">Barter Exchange</Link>
          <Link href="/">← Public Site</Link>
          <a href="#" onClick={(e) => { e.preventDefault(); Auth.logout('/'); }} style={{ color: 'rgba(255,255,255,0.6)' }}>
            Logout
          </a>
        </div>
      </nav>

      <div className="dash-layout">
        {/* SIDEBAR */}
        <aside className="dash-sidebar">
          <div className="sidebar-profile">
            <div className="profile-avatar">👤</div>
            <div className="profile-name">Venkat Rao</div>
            <div className="profile-tier">💎 Platinum Member</div>
            <div className="profile-bc">
              <div className="profile-bc-num">24</div>
              <div className="profile-bc-lbl">Barter Credits (BC)</div>
            </div>
          </div>
          <nav className="dash-nav">
            {NAV.map((n, i) =>
              n.section ? (
                <div key={i} className="dash-nav-section">{n.section}</div>
              ) : (
                <div
                  key={n.id}
                  className={`dash-nav-item${panel === n.id ? ' active' : ''}`}
                  onClick={() => setPanel(n.id)}
                >
                  <i className={`fas ${n.icon}`}></i> {n.label}
                  {n.badge && <span className="badge-count">{n.badge}</span>}
                </div>
              )
            )}
            <div className="dash-nav-item" onClick={() => Auth.logout('/')}>
              <i className="fas fa-sign-out-alt"></i> Logout
            </div>
          </nav>
        </aside>

        <main className="dash-main">
          {/* OVERVIEW */}
          {panel === 'overview' && (
            <div className="panel active">
              <div className="dash-topbar">
                <div>
                  <h1>Good morning, Venkat 👋</h1>
                  <p style={{ color: 'var(--gray)', fontSize: '14px' }}>Here&apos;s your activity summary for April 2026</p>
                </div>
                <Link href="/barter-exchange" className="btn btn-primary btn-sm">
                  <i className="fas fa-plus"></i> Post a Listing
                </Link>
              </div>
              <div className="stat-cards-grid">
                {[
                  { icon: '🪙', bg: 'var(--mint)', color: 'var(--green)', chg: '+3 this week', v: '24', l: 'Barter Credits (BC)' },
                  { icon: '🤝', bg: 'rgba(245,166,35,0.12)', color: 'var(--amber)', chg: '+2 this month', v: '18', l: 'Completed Barters' },
                  { icon: '⭐', bg: 'rgba(124,58,237,0.1)', color: '#7c3aed', chg: 'Top 5%', v: '342', l: 'Green Rating Score' },
                  { icon: '👥', bg: 'rgba(29,158,117,0.1)', color: 'var(--green)', chg: '+8 this month', v: '34', l: 'Network Members' },
                ].map((s, i) => (
                  <div key={i} className="stat-card">
                    <div className="sc-top">
                      <div className="sc-icon" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
                      <span className="sc-change">{s.chg}</span>
                    </div>
                    <div className="sc-value">{s.v}</div>
                    <div className="sc-label">{s.l}</div>
                  </div>
                ))}
              </div>

              <div className="grid-2" style={{ gap: '24px' }}>
                <div style={{ background: 'white', borderRadius: 'var(--radius)', padding: '24px', boxShadow: 'var(--shadow)' }}>
                  <h3 style={{ fontSize: '17px', color: 'var(--dark-green)', marginBottom: '16px' }}>
                    <i className="fas fa-exchange-alt" style={{ color: 'var(--green)' }}></i> Active Barter Listings
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                      { t: 'Organic Vegetables', n: 'Needs: Tailoring work', bc: '4 BC' },
                      { t: 'PM Suryaghar Guidance', n: 'Needs: Translation help', bc: '6 BC' },
                    ].map((x, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--mint)', borderRadius: '8px' }}>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '14px' }}>{x.t}</div>
                          <div style={{ fontSize: '12px', color: 'var(--gray)' }}>{x.n}</div>
                        </div>
                        <span className="listing-bc" style={{ fontSize: '13px' }}>{x.bc}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/barter-exchange" className="btn btn-outline btn-sm" style={{ marginTop: '14px' }}>
                    <i className="fas fa-plus"></i> Add New Listing
                  </Link>
                </div>
                <div style={{ background: 'white', borderRadius: 'var(--radius)', padding: '24px', boxShadow: 'var(--shadow)' }}>
                  <h3 style={{ fontSize: '17px', color: 'var(--dark-green)', marginBottom: '16px' }}>
                    <i className="fas fa-link" style={{ color: 'var(--amber)' }}></i> Your Referral Link
                  </h3>
                  <div style={{ background: 'var(--light-gray)', borderRadius: '8px', padding: '12px', fontFamily: 'monospace', fontSize: '13px', color: 'var(--dark-green)', marginBottom: '14px', wordBreak: 'break-all' }}>
                    mybng.net/join/VENKAT2024
                  </div>
                  <div className="grid-2" style={{ gap: '8px' }}>
                    <button
                      className="btn btn-green btn-sm"
                      onClick={() => {
                        if (typeof navigator !== 'undefined' && navigator.clipboard) {
                          navigator.clipboard.writeText('mybng.net/join/VENKAT2024');
                        }
                        showToast('Link copied!', 'success');
                      }}
                    >
                      <i className="fas fa-copy"></i> Copy Link
                    </button>
                    <button className="btn btn-primary btn-sm" onClick={() => showToast('Opening WhatsApp share...', 'success')}>
                      <i className="fab fa-whatsapp"></i> Share on WA
                    </button>
                  </div>
                  <div style={{ marginTop: '14px', padding: '12px', background: 'var(--mint)', borderRadius: '8px' }}>
                    <div style={{ fontSize: '13px', color: 'var(--dark-green)', fontWeight: 600 }}>34 Members Invited</div>
                    <div style={{ fontSize: '12px', color: 'var(--gray)' }}>You&apos;ve earned 12 BC from referrals</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* WALLET */}
          {panel === 'wallet' && (
            <div className="panel active">
              <div className="dash-topbar">
                <h1>BC Wallet 💰</h1>
                <button className="btn btn-primary btn-sm" onClick={() => showToast('QR code generated for BC transfer!', 'success')}>
                  <i className="fas fa-qrcode"></i> My QR Code
                </button>
              </div>
              <div className="wallet-card">
                <div className="wallet-balance-label">Your Barter Credit Balance</div>
                <div className="wallet-balance">24</div>
                <div className="wallet-balance-inr">≈ ₹4,800 community value · Never convertible to cash</div>
                <div className="wallet-actions">
                  <button className="wallet-btn" onClick={() => showToast('Earn more BCs by completing time donations or barters!', 'success')}>
                    <i className="fas fa-plus-circle"></i> Earn More
                  </button>
                  <button className="wallet-btn" onClick={() => setPanel('redeem')}>
                    <i className="fas fa-gift"></i> Redeem
                  </button>
                  <button className="wallet-btn" onClick={() => showToast('QR transfer opened!', 'success')}>
                    <i className="fas fa-qrcode"></i> Transfer
                  </button>
                </div>
              </div>
              <div style={{ background: 'white', borderRadius: 'var(--radius)', padding: '24px', boxShadow: 'var(--shadow)' }}>
                <h3 style={{ fontSize: '17px', color: 'var(--dark-green)', marginBottom: '4px' }}>Transaction History</h3>
                <p style={{ fontSize: '13px', color: 'var(--gray)', marginBottom: '20px' }}>All your BC credits and debits</p>
                {[
                  { cls: 'credit', icon: '⏰', t: 'Time Donation — Community Camp', d: 'April 10, 2026 · 4 hours logged', a: '+3 BC' },
                  { cls: 'credit', icon: '🤝', t: 'Barter Completed — Vegetables for Tailoring', d: 'April 8, 2026 · Matched with Priya Sharma', a: '+4 BC' },
                  { cls: 'credit', icon: '👥', t: 'Referral Bonus — Raju Kumar joined', d: 'April 5, 2026 · Community reward', a: '+2 BC' },
                  { cls: 'debit', icon: '☀️', t: 'Redeemed — Solar Lamp Kit', d: 'March 28, 2026 · Dispatched to your address', a: '-8 BC' },
                  { cls: 'credit', icon: '💎', t: 'Platinum Tier Bonus', d: 'March 1, 2026 · Monthly reward', a: '+10 BC' },
                ].map((x, i) => (
                  <div key={i} className={`txn-row txn-${x.cls}`}>
                    <div className="txn-icon">{x.icon}</div>
                    <div className="txn-info">
                      <div className="txn-title">{x.t}</div>
                      <div className="txn-date">{x.d}</div>
                    </div>
                    <div className="txn-amount">{x.a}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* GREEN RATING */}
          {panel === 'greenrating' && (
            <div className="panel active">
              <div className="dash-topbar">
                <h1>Green Rating ⭐</h1>
                <button className="btn btn-primary btn-sm" onClick={() => showToast('Badge downloaded!', 'success')}>
                  <i className="fas fa-download"></i> Download Badge
                </button>
              </div>
              <div className="grid-2" style={{ gap: '24px', marginBottom: '24px' }}>
                <div style={{ background: 'white', borderRadius: 'var(--radius)', padding: '28px', boxShadow: 'var(--shadow)', textAlign: 'center' }}>
                  <div style={{ fontSize: '14px', color: 'var(--gray)', marginBottom: '8px' }}>Your Current Score</div>
                  <div style={{ fontFamily: 'Poppins', fontSize: '64px', fontWeight: 900, color: 'var(--dark-green)' }}>342</div>
                  <div style={{ fontSize: '18px', color: '#7c3aed', fontWeight: 700, margin: '8px 0' }}>💎 PLATINUM</div>
                  <div style={{ background: 'var(--light-gray)', borderRadius: '50px', height: '10px', margin: '16px 0', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: '90%', background: 'linear-gradient(90deg,var(--green),#7c3aed)', borderRadius: '50px' }}></div>
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--gray)' }}>342 / 500+ points · Top 3% of all members</div>
                </div>
                <div style={{ background: 'white', borderRadius: 'var(--radius)', padding: '28px', boxShadow: 'var(--shadow)' }}>
                  <h3 style={{ fontSize: '17px', color: 'var(--dark-green)', marginBottom: '16px' }}>Tier Benefits Unlocked</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {['+10 BC bonus every month', 'Community Leader title', 'EV Cycle eligible for redemption', 'Featured in Media & Website', 'Priority barter matching'].map((t) => (
                      <div key={t} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '28px', height: '28px', background: 'var(--green)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '12px', flexShrink: 0 }}>
                          <i className="fas fa-check"></i>
                        </div>
                        <span style={{ fontSize: '14px' }}>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ background: 'white', borderRadius: 'var(--radius)', padding: '24px', boxShadow: 'var(--shadow)' }}>
                <h3 style={{ fontSize: '17px', color: 'var(--dark-green)', marginBottom: '4px' }}>Earn More Green Points</h3>
                <p style={{ fontSize: '13px', color: 'var(--gray)', marginBottom: '18px' }}>Complete these actions to increase your score</p>
                {[
                  ['c1', 'Attend a Barter Mela or Community Camp', '+15 pts'],
                  ['c2', 'Complete 3 Barter Exchanges this month', '+20 pts'],
                  ['c3', 'Plant a tree and upload photo proof', '+10 pts'],
                  ['c4', 'Refer 5 new members this month', '+25 pts'],
                  ['c5', 'Complete Skill India PMKVY certification', '+30 pts'],
                  ['c6', 'Help a member apply for PM Suryaghar', '+20 pts'],
                ].map(([k, label, pts]) => (
                  <div key={k} className="check-item">
                    <div className={`check-box${checks[k] ? ' checked' : ''}`} onClick={() => toggleCheck(k)}>
                      {checks[k] && <i className="fas fa-check" style={{ fontSize: '12px' }}></i>}
                    </div>
                    <div className="check-label">{label}</div>
                    <span className="check-pts">{pts}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NOTIFICATIONS */}
          {panel === 'notifications' && (
            <div className="panel active">
              <div className="dash-topbar">
                <h1>Notifications 🔔</h1>
                <button className="btn btn-outline btn-sm" onClick={() => showToast('All notifications marked as read', 'success')}>
                  Mark All Read
                </button>
              </div>
              {[
                { cls: 'unread', icon: '🤝', t: 'New Barter Match Found!', d: 'Priya Sharma (Tailoring) is interested in your Organic Vegetables listing. Tap to connect.', time: '2 hours ago' },
                { cls: 'amber unread', icon: '🪙', t: '+10 BC credited to your wallet!', d: 'Your monthly Platinum tier bonus has been credited. Current balance: 24 BC.', time: '1 day ago' },
                { cls: 'unread', icon: '📅', t: 'Barter Mela this Sunday!', d: 'Community Barter Mela at Ameerpet Community Hall. Earn 15 Green Rating points for attending.', time: '2 days ago' },
                { cls: '', icon: '👥', t: 'Raju Kumar joined using your referral!', d: 'You earned 2 BC as referral bonus. Raju is now part of your community network.', time: '4 days ago' },
                { cls: '', icon: '⭐', t: 'You received a 5-star rating!', d: 'Lakshmi Devi rated your PM Suryaghar guidance service 5 stars. Well done!', time: '5 days ago' },
              ].map((n, i) => (
                <div key={i} className={`notif-item ${n.cls}`}>
                  <div className="notif-icon">{n.icon}</div>
                  <div>
                    <div className="notif-title">{n.t}</div>
                    <div className="notif-desc">{n.d}</div>
                    <div className="notif-time">{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* REDEEM */}
          {panel === 'redeem' && (
            <div className="panel active">
              <div className="dash-topbar">
                <h1>Redeem BCs 🎁</h1>
                <div style={{ background: 'var(--mint)', padding: '8px 18px', borderRadius: '8px', fontWeight: 700, color: 'var(--dark-green)' }}>
                  Balance: <span style={{ color: 'var(--green)' }}>24 BC</span> = ₹4,800 value
                </div>
              </div>
              <div className="alert alert-info">
                <i className="fas fa-info-circle"></i> BCs are community credits — they cannot be converted to cash. Redeem for real products below.
              </div>
              <div className="grid-3" style={{ gap: '20px' }}>
                {[
                  { emoji: '☀️', t: 'Solar Lamp Kit', d: 'LED solar lamp, 8W. Charges in sunlight. 10 hours backup. Ideal for rural homes.', bc: '8 BC', cta: 'Redemption request sent! Admin will process in 3-5 days.' },
                  { emoji: '🌱', t: 'Organic Starter Kit', d: 'Seeds, organic fertilizer, grow bags. Start your home kitchen garden today.', bc: '5 BC', cta: 'Redemption request sent!' },
                  { emoji: '🚲', t: 'EV Cycle', d: 'Electric bicycle, 25km range. Zero pollution, zero fuel cost. For Platinum members only.', bc: '80 BC', cta: 'You need 56 more BC for this item. Keep contributing!', tag: 'PLATINUM ONLY' },
                ].map((r, i) => (
                  <div key={i} style={{ background: 'white', borderRadius: 'var(--radius)', padding: '24px', boxShadow: 'var(--shadow)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                    {r.tag && (
                      <div style={{ position: 'absolute', top: '12px', right: '12px', background: '#7c3aed', color: 'white', fontSize: '10px', fontWeight: 700, padding: '4px 10px', borderRadius: '50px' }}>
                        {r.tag}
                      </div>
                    )}
                    <div style={{ fontSize: '48px', marginBottom: '12px' }}>{r.emoji}</div>
                    <h3 style={{ fontSize: '17px', color: 'var(--dark-green)', marginBottom: '8px' }}>{r.t}</h3>
                    <p style={{ fontSize: '13px', color: 'var(--gray)', marginBottom: '16px' }}>{r.d}</p>
                    <div style={{ fontFamily: 'Poppins', fontSize: '24px', fontWeight: 900, color: 'var(--amber)', marginBottom: '14px' }}>{r.bc}</div>
                    <button className="btn btn-green" style={{ width: '100%', justifyContent: 'center' }} onClick={() => showToast(r.cta, 'success')}>
                      <i className="fas fa-gift"></i> Redeem Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NETWORK */}
          {panel === 'network' && (
            <div className="panel active">
              <div className="dash-topbar">
                <h1>My Network 👥</h1>
                <button className="btn btn-primary btn-sm" onClick={() => showToast('Referral link copied!', 'success')}>
                  <i className="fas fa-copy"></i> Copy Referral Link
                </button>
              </div>
              <div className="stat-cards-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
                {[
                  { icon: '👥', bg: 'var(--mint)', v: '34', l: 'Total Network Size' },
                  { icon: '🪙', bg: 'rgba(245,166,35,0.1)', v: '12 BC', l: 'Earned from Network' },
                  { icon: '📈', bg: 'var(--mint)', v: 'Level 4', l: 'Community Reach' },
                ].map((s, i) => (
                  <div key={i} className="stat-card">
                    <div className="sc-top"><div className="sc-icon" style={{ background: s.bg }}>{s.icon}</div></div>
                    <div className="sc-value">{s.v}</div>
                    <div className="sc-label">{s.l}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: 'white', borderRadius: 'var(--radius)', padding: '24px', boxShadow: 'var(--shadow)' }}>
                <h3 style={{ fontSize: '17px', color: 'var(--dark-green)', marginBottom: '4px' }}>Members You Invited Directly</h3>
                <p style={{ fontSize: '13px', color: 'var(--gray)', marginBottom: '18px' }}>People who joined bNg through your personal referral link</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {[
                    { emoji: '👨', name: 'Raju Kumar', info: 'Joined April 5, 2026 · 🥇 Gold' },
                    { emoji: '👩', name: 'Sunita Devi', info: 'Joined March 28, 2026 · 🥈 Silver' },
                    { emoji: '👨', name: 'Arjun Mehta', info: 'Joined March 15, 2026 · 🥉 Bronze' },
                  ].map((m, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px', background: 'var(--off-white)', borderRadius: '10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--mint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{m.emoji}</div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '14px' }}>{m.name}</div>
                          <div style={{ fontSize: '12px', color: 'var(--gray)' }}>{m.info}</div>
                        </div>
                      </div>
                      <span className="listing-bc" style={{ fontSize: '13px' }}>Active</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* BARTERS */}
          {panel === 'barters' && (
            <div className="panel active">
              <div className="dash-topbar">
                <h1>My Barters 🤝</h1>
                <Link href="/barter-exchange" className="btn btn-primary btn-sm">
                  <i className="fas fa-plus"></i> New Listing
                </Link>
              </div>
              <div className="tabs-nav">
                {['Active (2)', 'Pending (1)', 'Completed (18)'].map((t, i) => (
                  <button key={t} className={`tab-btn${barterTab === i ? ' active' : ''}`} onClick={() => setBarterTab(i)}>
                    {t}
                  </button>
                ))}
              </div>
              {barterTab === 0 && (
                <div style={{ display: 'grid', gap: '16px' }}>
                  <div className="listing-card-full">
                    <div className="lc-top">
                      <div>
                        <div className="lc-title">🥦 Organic Vegetables (Weekly)</div>
                        <div className="lc-cat">Farm Produce · Medchal</div>
                      </div>
                      <span className="listing-bc">4 BC</span>
                    </div>
                    <div className="lc-need"><strong>Needs:</strong> Tailoring / stitching work</div>
                    <div className="lc-footer">
                      <span style={{ fontSize: '13px', color: 'var(--green)', fontWeight: 700 }}>
                        <i className="fas fa-circle" style={{ fontSize: '8px' }}></i> Active · 3 interested
                      </span>
                      <button className="interest-btn" onClick={() => showToast('Viewing interested members...', 'success')}>
                        View Interests
                      </button>
                    </div>
                  </div>
                </div>
              )}
              {barterTab === 1 && (
                <div style={{ textAlign: 'center', padding: '40px', color: 'var(--gray)' }}>No pending barters</div>
              )}
              {barterTab === 2 && (
                <div style={{ fontSize: '14px', color: 'var(--gray)', padding: '20px' }}>
                  18 barters completed. All details in your transaction history.
                </div>
              )}
            </div>
          )}

          {/* DONATIONS */}
          {panel === 'donations' && (
            <div className="panel active">
              <div className="dash-topbar">
                <h1>Time Donations ⏰</h1>
                <button className="btn btn-primary btn-sm" onClick={() => showToast('QR scanner opened. Scan the camp QR code to log your hours.', 'success')}>
                  <i className="fas fa-qrcode"></i> Scan QR to Log Hours
                </button>
              </div>
              <div className="stat-cards-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
                {[
                  { icon: '⏱️', bg: 'var(--mint)', v: '186h', l: 'Total Hours Donated' },
                  { icon: '📅', bg: 'rgba(245,166,35,0.1)', v: '12', l: 'Camps Attended' },
                  { icon: '🪙', bg: 'var(--mint)', v: '24 BC', l: 'Earned via Donations' },
                ].map((s, i) => (
                  <div key={i} className="stat-card">
                    <div className="sc-top"><div className="sc-icon" style={{ background: s.bg }}>{s.icon}</div></div>
                    <div className="sc-value">{s.v}</div>
                    <div className="sc-label">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROFILE */}
          {panel === 'profile' && (
            <div className="panel active">
              <div className="dash-topbar">
                <h1>My Profile 👤</h1>
                <button className="btn btn-primary btn-sm" onClick={() => showToast('Profile saved!', 'success')}>
                  <i className="fas fa-save"></i> Save Changes
                </button>
              </div>
              <div style={{ background: 'white', borderRadius: 'var(--radius)', padding: '32px', boxShadow: 'var(--shadow)', maxWidth: '640px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '28px' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', border: '3px solid var(--amber)' }}>
                    👤
                  </div>
                  <div>
                    <button className="btn btn-outline btn-sm"><i className="fas fa-camera"></i> Change Photo</button>
                    <div style={{ fontSize: '12px', color: 'var(--gray)', marginTop: '6px' }}>JPG, PNG up to 2MB</div>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input type="text" className="form-control" defaultValue="Venkat Rao" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input type="tel" className="form-control" defaultValue="9876543210" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">State</label>
                    <input type="text" className="form-control" defaultValue="Telangana" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input type="text" className="form-control" defaultValue="Hyderabad" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Bio</label>
                  <textarea className="form-control" rows={3} defaultValue="I help farmers and communities apply for government schemes. Volunteer since 2022." />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
