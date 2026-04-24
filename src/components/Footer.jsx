'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith('/dashboard')) return null;

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-ngo-badge">
            <i className="fas fa-shield-alt"></i> NGO Reg. No. 869/2016
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div className="nav-logo-box">bN</div>
            <div>
              <span style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: '20px', color: 'white' }}>bNg</span>
              <small style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '11px' }}>
                Barter &amp; Green Foundation
              </small>
            </div>
          </div>
          <p>
            India&apos;s first community-powered barter economy NGO. Give Time. Earn Value. Change India.
            No money. No dependency. Pure dignity of work. Niswardhatha (నిస్వార్థత).
          </p>
          <div className="social-links">
            <a className="social-link" href="#" aria-label="WhatsApp"><i className="fab fa-whatsapp"></i></a>
            <a className="social-link" href="#" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
            <a className="social-link" href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            <a className="social-link" href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a className="social-link" href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link href="/"><i className="fas fa-chevron-right"></i>Home</Link></li>
            <li><Link href="/about"><i className="fas fa-chevron-right"></i>About bNg</Link></li>
            <li><Link href="/how-it-works"><i className="fas fa-chevron-right"></i>How It Works</Link></li>
            <li><Link href="/join"><i className="fas fa-chevron-right"></i>Join Us</Link></li>
            <li><Link href="/barter-exchange"><i className="fas fa-chevron-right"></i>Barter Exchange</Link></li>
            <li><Link href="/blog"><i className="fas fa-chevron-right"></i>Blog</Link></li>
            <li><Link href="/contact"><i className="fas fa-chevron-right"></i>Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Our Causes</h4>
          <ul>
            <li><a href="#"><i className="fas fa-chevron-right"></i>Green Energy</a></li>
            <li><a href="#"><i className="fas fa-chevron-right"></i>Women Empowerment</a></li>
            <li><a href="#"><i className="fas fa-chevron-right"></i>Rural Startups</a></li>
            <li><a href="#"><i className="fas fa-chevron-right"></i>Tree Plantation</a></li>
            <li><a href="#"><i className="fas fa-chevron-right"></i>Health Camps</a></li>
            <li><a href="#"><i className="fas fa-chevron-right"></i>Gram Swaraj</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <div className="footer-contact-item">
            <i className="fas fa-map-marker-alt"></i>
            <span>8-2-172, Flat 101, Punjagutta, Hyderabad, Telangana — 500082</span>
          </div>
          <div className="footer-contact-item">
            <i className="fas fa-envelope"></i>
            <span>mybng.net@gmail.com</span>
          </div>
          <div className="footer-contact-item">
            <i className="fab fa-whatsapp"></i>
            <span>WhatsApp for Instant Support</span>
          </div>
          <div className="footer-contact-item">
            <i className="fas fa-globe"></i>
            <span>www.mybng.net</span>
          </div>
          <div className="footer-lang">
            <button className="lang-btn active" type="button">EN</button>
            <button className="lang-btn" type="button">తెలుగు</button>
            <button className="lang-btn" type="button">हिंदी</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Barter &amp; Green Foundation. NGO Reg. No. 869/2016. All rights reserved.</span>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Use</a>
          <a href="#">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
