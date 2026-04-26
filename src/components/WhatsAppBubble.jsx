'use client';

import { usePathname } from 'next/navigation';

export default function WhatsAppBubble() {
  const pathname = usePathname();
  if (pathname?.startsWith('/dashboard')) return null;

  return (
    <a
      href="https://wa.me/918790833255?text=Hi%20bNg!%20I%20want%20to%20know%20more%20about%20joining."
      target="_blank"
      rel="noopener noreferrer"
      className="wa-bubble"
      title="Chat on WhatsApp"
      aria-label="Chat on WhatsApp"
    >
      <i className="fab fa-whatsapp"></i>
    </a>
  );
}
