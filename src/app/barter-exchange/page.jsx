'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { showToast } from '@/lib/toast';

const LISTINGS = [
  { cat: 'services', title: '🔧 Expert Cycle & Motorcycle Repair', sub: 'Repair Services · Ameerpet, Hyderabad', bc: '3 BC', meta: ['Valid 1 month', '2 km radius', '12 views'], need: 'Rice / vegetables (5 kg) or any equivalent grocery', avatar: '👨‍🔧', name: 'Raju Kumar', tier: '🥇 Gold · 4.8 ★' },
  { cat: 'skills', title: '📚 Math & Science Tuition (Class 8–10)', sub: 'Education · Kukatpally, Hyderabad', bc: '5 BC', meta: ['Ongoing', '5 km radius', '28 views'], need: 'Laptop repair / IT troubleshooting (1–2 hours)', avatar: '👩‍🏫', name: 'Lakshmi Devi', tier: '🥈 Silver · 4.9 ★' },
  { cat: 'farm', title: '🥦 Fresh Organic Vegetables (Weekly Supply)', sub: 'Farm Produce · Medchal, Telangana', bc: '4 BC', meta: ['3 months', 'District-wide', '45 views'], need: 'Tailoring / stitching (sarees, school uniforms)', avatar: '👨‍🌾', name: 'Venkat Rao', tier: '💎 Platinum · 5.0 ★' },
  { cat: 'digital', title: '💻 Website Design & Social Media Setup', sub: 'Digital Services · Remote / Online', bc: '8 BC', meta: ['2 weeks', 'State-wide', '67 views'], need: 'Accounting / tax filing help for small business', avatar: '👨‍💻', name: 'Arjun Mehta', tier: '🥇 Gold · 4.7 ★' },
  { cat: 'goods', title: '🪡 Expert Tailoring & Embroidery', sub: 'Goods & Services · LB Nagar, Hyderabad', bc: '3 BC', meta: ['1 month', '10 km radius', '19 views'], need: 'Grocery items (dal, oil, spices) worth 3 BC', avatar: '👩‍🎨', name: 'Priya Sharma', tier: '🥉 Bronze · 4.5 ★' },
  { cat: 'services', title: '🏥 Basic Health Checkup Camp', sub: 'Healthcare · Warangal, Telangana', bc: '6 BC', meta: ['1 week', 'District-wide', '33 views'], need: 'Venue / community hall space for camp + chairs', avatar: '👨‍⚕️', name: 'Dr. Srinivas', tier: '💎 Platinum · 5.0 ★' },
];

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'services', label: '🔧 Services' },
  { key: 'goods', label: '📦 Goods' },
  { key: 'skills', label: '🎓 Skills' },
  { key: 'farm', label: '🌾 Farm' },
  { key: 'digital', label: '💻 Digital' },
  { key: 'labour', label: '🛠️ Labour' },
];

const RATINGS = [
  { key: 'any', label: 'Any' },
  { key: 'bronze', label: '🥉 Bronze+' },
  { key: 'silver', label: '🥈 Silver+' },
  { key: 'gold', label: '🥇 Gold+' },
];

export default function BarterExchangePage() {
  const [cat, setCat] = useState('all');
  const [rating, setRating] = useState('any');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return LISTINGS.filter((l) => {
      if (cat !== 'all' && l.cat !== cat) return false;
      if (q && !(
        l.title.toLowerCase().includes(q) ||
        l.sub.toLowerCase().includes(q) ||
        l.need.toLowerCase().includes(q) ||
        l.name.toLowerCase().includes(q)
      )) return false;
      return true;
    });
  }, [cat, search]);

  const clearFilters = () => {
    setCat('all');
    setRating('any');
    setSearch('');
  };

  return (
    <>
      <section className="page-hero">
        <div>
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <span>Barter Exchange</span>
          </div>
          <h1>Barter <span>Exchange</span></h1>
          <p>Browse real listings. Find your match. Exchange skills &amp; goods without a single rupee.</p>
        </div>
      </section>

      <div className="exchange-layout">
        {/* FILTER PANEL */}
        <div className="filter-panel reveal">
          <h3><i className="fas fa-filter" style={{ color: 'var(--green)' }}></i> Filter Listings</h3>

          <div className="post-cta">
            <h3><i className="fas fa-plus-circle"></i> Post a Listing</h3>
            <p>Members only. Register free to list your offers and needs.</p>
            <Link href="/join" className="btn btn-primary btn-sm">Post My Offer →</Link>
          </div>

          <div className="filter-group">
            <label>Category</label>
            <div>
              {CATEGORIES.map((c) => (
                <span
                  key={c.key}
                  className={`cat-chip${cat === c.key ? ' active' : ''}`}
                  onClick={() => setCat(c.key)}
                >
                  {c.label}
                </span>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label>Location</label>
            <input type="text" className="form-control" placeholder="Enter city or pincode" style={{ fontSize: '14px', padding: '10px 14px' }} />
          </div>

          <div className="filter-group">
            <label>BC Value Range</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input type="number" className="form-control" placeholder="Min" min="1" style={{ fontSize: '14px', padding: '10px' }} />
              <input type="number" className="form-control" placeholder="Max" min="1" style={{ fontSize: '14px', padding: '10px' }} />
            </div>
          </div>

          <div className="filter-group">
            <label>Green Rating</label>
            <div>
              {RATINGS.map((r) => (
                <span
                  key={r.key}
                  className={`cat-chip${rating === r.key ? ' active' : ''}`}
                  onClick={() => setRating(r.key)}
                >
                  {r.label}
                </span>
              ))}
            </div>
          </div>

          <button className="btn btn-green" style={{ width: '100%', justifyContent: 'center' }}>
            <i className="fas fa-search"></i> Apply Filters
          </button>
          <button
            onClick={clearFilters}
            style={{ width: '100%', background: 'none', border: 'none', color: 'var(--gray)', fontSize: '13px', marginTop: '10px', cursor: 'pointer', textDecoration: 'underline' }}
          >
            Clear All Filters
          </button>

          <div className="map-strip" style={{ marginTop: '20px' }}>
            <i className="fas fa-map-marked-alt"></i>
            <p>Barter Near Me</p>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => showToast('Location access requested! Showing listings near you.', 'success')}
            >
              <i className="fas fa-location-arrow"></i> Use My Location
            </button>
          </div>
        </div>

        {/* LISTINGS */}
        <div>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search: 'cycle repair', 'math tuition', 'organic vegetables'..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <i className="fas fa-search"></i>
          </div>

          <div className="listings-header">
            <div className="listings-count"><strong>{filtered.length}</strong> listings found</div>
            <select className="sort-select" onChange={(e) => showToast('Listings sorted: ' + e.target.value, 'success')}>
              <option value="newest">Sort: Newest First</option>
              <option value="nearest">Nearest</option>
              <option value="bc-high">Highest BC</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>

          <div className="listings-grid-main">
            {filtered.map((l, i) => (
              <div key={i} className="listing-card-full">
                <div className="lc-top">
                  <div>
                    <div className="lc-title">{l.title}</div>
                    <div className="lc-cat">{l.sub}</div>
                  </div>
                  <span className="listing-bc">{l.bc}</span>
                </div>
                <div className="lc-meta">
                  <span><i className="fas fa-clock"></i>{l.meta[0]}</span>
                  <span><i className="fas fa-map-marker-alt"></i>{l.meta[1]}</span>
                  <span><i className="fas fa-eye"></i>{l.meta[2]}</span>
                </div>
                <div className="lc-need"><strong>Needs:</strong> {l.need}</div>
                <div className="lc-footer">
                  <div className="member-info">
                    <div className="member-avatar-sm">{l.avatar}</div>
                    <div>
                      <div className="member-name">{l.name}</div>
                      <div className="member-tier">{l.tier}</div>
                    </div>
                  </div>
                  <button
                    className="interest-btn"
                    onClick={() => showToast(`Interest sent! ${l.name.split(' ')[0]} will be notified on WhatsApp.`, 'success')}
                  >
                    <i className="fas fa-handshake"></i> Interested
                  </button>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div style={{ gridColumn: '1 / -1', background: 'white', borderRadius: 'var(--radius)', padding: '40px', textAlign: 'center', color: 'var(--gray)' }}>
                No listings match your filters.
              </div>
            )}
          </div>

          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <button className="btn btn-outline" onClick={() => showToast('Loading more listings...', 'success')}>
              <i className="fas fa-plus"></i> Load More Listings
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
