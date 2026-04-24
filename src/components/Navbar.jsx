'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { href: '/about', label: 'About' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/barter-exchange', label: 'Exchange' },
  { href: '/causes', label: 'Causes' },
  { href: '/impact', label: 'Impact' },
  { href: '/govt-schemes', label: 'Schemes' },
  { href: '/blog', label: 'Blog' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Don't render public navbar on dashboard (dashboard has its own layout)
  const isDashboard = pathname?.startsWith('/dashboard');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    // Lock body scroll when mobile menu open
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Close menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (isDashboard) return null;

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname === href || pathname?.startsWith(href + '/');

  return (
    <>
      {/* MOBILE MENU */}
      <div className={`mobile-menu${mobileOpen ? ' open' : ''}`}>
        <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu">
          <i className="fas fa-times"></i>
        </button>
        <Link href="/">Home</Link>
        {NAV_ITEMS.map((n) => (
          <Link key={n.href} href={n.href}>
            {n.label}
          </Link>
        ))}
        <Link href="/join" style={{ color: 'var(--amber)' }}>
          Join Free →
        </Link>
      </div>

      {/* NAVBAR */}
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <Link className="nav-logo" href="/">
          <div className="nav-logo-box">bN</div>
          <div className="nav-logo-text">
            <span>bNg</span>
            <small>Barter &amp; Green Foundation</small>
          </div>
        </Link>
        <div className="nav-links">
          {NAV_ITEMS.map((n) => (
            <Link key={n.href} href={n.href} className={isActive(n.href) ? 'active' : ''}>
              {n.label}
            </Link>
          ))}
          <Link href="/join" className={`btn-nav nav-join-link${isActive('/join') ? ' active' : ''}`}>
            Join Free →
          </Link>
        </div>
        <button
          className="hamburger"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          type="button"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>
    </>
  );
}
