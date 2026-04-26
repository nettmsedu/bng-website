// Next.js auto-discovers this file and serves it at /sitemap.xml
// See: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://bng-website.vercel.app';

export default function sitemap() {
  const now = new Date();
  const routes = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/about/five-wings', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/about/we-five', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/how-it-works', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/barter-exchange', priority: 0.8, changeFrequency: 'daily' },
    { path: '/causes', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/impact', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/govt-schemes', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/blog', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/contact', priority: 0.7, changeFrequency: 'yearly' },
    { path: '/join', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/dashboard', priority: 0.5, changeFrequency: 'never' },
    { path: '/privacy-policy', priority: 0.4, changeFrequency: 'yearly' },
    { path: '/terms-of-use', priority: 0.4, changeFrequency: 'yearly' },
    { path: '/sitemap', priority: 0.3, changeFrequency: 'monthly' },
  ];

  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
