// Next.js auto-discovers this file and serves it at /robots.txt

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://bng-website.vercel.app';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/dashboard', '/api/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
