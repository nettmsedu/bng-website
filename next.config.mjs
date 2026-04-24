/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' }
    ]
  },
  async rewrites() {
    // Proxy /api/* from frontend to the Express backend during development
    // so we can just call fetch('/api/...') without CORS hassles
    const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    return [
      { source: '/api/:path*', destination: `${api}/api/:path*` }
    ];
  }
};

export default nextConfig;
