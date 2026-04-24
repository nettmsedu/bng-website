'use client';

import Link from 'next/link';
import { useState } from 'react';
import { showToast } from '@/lib/toast';

const POSTS = [
  { thumb: 'green', emoji: '☀️', cat: 'Green Energy', date: 'Apr 5, 2026', read: '4 min', title: 'How PM Suryaghar is Changing Lives in Rural Telangana', excerpt: '47 families in Medchal got solar lighting this quarter — all facilitated by bNg volunteers who earned BCs in return.' },
  { thumb: 'amber', emoji: '🤝', cat: 'Barter Economy', date: 'Apr 2, 2026', read: '3 min', title: 'Why Barter is the Future of Community Resilience in India', excerpt: "Cash-poor doesn't mean skill-poor. bNg's model proves that communities can thrive on the currency of time and trust." },
  { thumb: 'mint', emoji: '🚲', cat: 'Member Stories', date: 'Mar 28, 2026', read: '6 min', title: "Raju's Story: From Cycle Repair to EV Cycle Redemption", excerpt: 'A mechanic from Ameerpet repaired 60 cycles over 6 months. His Platinum tier BC balance was enough for an EV cycle — a life-changer.' },
  { thumb: 'green', emoji: '🌾', cat: 'Agriculture', date: 'Mar 22, 2026', read: '4 min', title: 'Organic Farming + bNg: A Perfect Partnership for Rural India', excerpt: "How small organic farmers are using the barter exchange to access services they could never afford — from accounting to transport." },
  { thumb: 'amber', emoji: '⚔️', cat: 'Agnisveer', date: 'Mar 15, 2026', read: '5 min', title: 'Agnisveer Veterans Find New Purpose Through bNg', excerpt: "Post-service life is tough. Here's how three Agnisveer veterans are using their skills to earn BCs and build new careers through bNg." },
  { thumb: 'mint', emoji: '💎', cat: 'Green Rating', date: 'Mar 8, 2026', read: '3 min', title: 'How to Reach Platinum in 90 Days — A Member\'s Guide', excerpt: 'A step-by-step breakdown from a Platinum member on how to maximize Green Rating points through camps, referrals, and consistent barters.' },
];

const CATS = ['All', 'Member Stories', 'Green Energy', 'Barter Economy', 'Govt. Schemes', 'తెలుగు', 'हिंदी'];

export default function BlogPage() {
  const [activeCat, setActiveCat] = useState('All');

  return (
    <>
      <section className="page-hero">
        <div>
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <span>Blog</span>
          </div>
          <h1>bNg <span>Stories</span></h1>
          <p>Member stories, barter economy insights, green living tips, and community updates.</p>
        </div>
      </section>

      <div className="blog-layout">
        <div>
          {/* FEATURED */}
          <div className="blog-featured reveal">
            <div className="blog-featured-thumb">🌱</div>
            <div className="blog-featured-body">
              <span className="badge badge-amber" style={{ marginBottom: '12px' }}>
                <i className="fas fa-star"></i> Featured Story
              </span>
              <div className="blog-meta">
                <span><i className="fas fa-user"></i> Lakshmi Devi</span>
                <span><i className="fas fa-calendar"></i> April 8, 2026</span>
                <span><i className="fas fa-clock"></i> 5 min read</span>
              </div>
              <div className="blog-title">From Teaching for Free to Earning Organic Vegetables — My bNg Journey</div>
              <p style={{ color: 'var(--gray)', fontSize: '15px', lineHeight: 1.7, marginBottom: '20px' }}>
                I had been teaching math to neighbourhood kids for years with nothing in return. When I joined bNg,
                those same hours started earning me Barter Credits. In 3 months, I redeemed them for 6 months of
                organic vegetables for my family...
              </p>
              <a href="#" className="blog-read">
                Read Full Story <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>

          {/* GRID */}
          <div className="blog-grid reveal">
            {POSTS.map((p, i) => (
              <div key={i} className="blog-card">
                <div className={`blog-thumb ${p.thumb}`}>
                  <span>{p.emoji}</span>
                  <span className="blog-cat">{p.cat}</span>
                </div>
                <div className="blog-body">
                  <div className="blog-meta">
                    <span><i className="fas fa-calendar"></i>{p.date}</span>
                    <span><i className="fas fa-clock"></i>{p.read}</span>
                  </div>
                  <div className="blog-title">{p.title}</div>
                  <p className="blog-excerpt">{p.excerpt}</p>
                  <a href="#" className="blog-read">Read More <i className="fas fa-arrow-right"></i></a>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <button className="btn btn-outline" onClick={() => showToast('Loading more articles...', 'success')}>
              <i className="fas fa-plus"></i> Load More Articles
            </button>
          </div>
        </div>

        <aside>
          <div className="sidebar reveal">
            <h3>Categories</h3>
            <div>
              {CATS.map((c) => (
                <span
                  key={c}
                  className={`cat-tag${activeCat === c ? ' active' : ''}`}
                  onClick={() => {
                    setActiveCat(c);
                    showToast('Filtering: ' + c, 'success');
                  }}
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div className="sidebar reveal">
            <h3>Popular Posts</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { e: '🌱', t: "From Teaching to Earning Vegetables — Lakshmi's Story" },
                { e: '☀️', t: 'PM Suryaghar: The Complete bNg Guide' },
                { e: '💎', t: 'How to Reach Platinum in 90 Days' },
              ].map((p, i) => (
                <a href="#" key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <div style={{ width: '56px', height: '56px', background: 'var(--mint)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>
                    {p.e}
                  </div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--dark-green)', lineHeight: 1.4 }}>{p.t}</div>
                </a>
              ))}
            </div>
          </div>
          <div className="sidebar reveal" style={{ background: 'linear-gradient(135deg,var(--dark-green),#1a7a57)' }}>
            <h3 style={{ color: 'var(--amber)' }}>Get Updates</h3>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', marginBottom: '14px' }}>
              Subscribe to bNg&apos;s WhatsApp channel for weekly stories and camp announcements.
            </p>
            <a href="#" className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
              <i className="fab fa-whatsapp"></i> Subscribe on WhatsApp
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
