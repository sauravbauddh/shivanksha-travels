import type { NextConfig } from 'next';

// Old destination pages that are now packages or merged guides (kept so indexed links don't break).
const OLD_DESTINATIONS: Record<string, string> = {
  'char-dham': '/packages?type=chardham',
  'do-dham': '/packages?type=chardham',
  'ek-dham': '/destinations/kedarnath',
  'ramayana-yatra': '/packages',
  nainital: '/packages/nainital-2-nights-tour-package',
  bhimtal: '/packages/bhimtal-2-nights-tour-package',
  mussoorie: '/packages/mussoorie-3-nights-tour-package',
};

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  images: {
    // WebP only: AVIF is slightly smaller but many times slower to create on a cache miss.
    formats: ['image/webp'],
    // Next 16 only serves listed qualities; 85 keeps temple and mountain photos sharp.
    qualities: [75, 85],
    deviceSizes: [360, 480, 640, 828, 1080, 1440, 1920, 2560],
    imageSizes: [96, 160, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
    ],
  },

  async redirects() {
    return [
      // One canonical host.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'shivankshatravels.in' }],
        destination: 'https://www.shivankshatravels.in/:path*',
        permanent: true,
      },
      ...Object.entries(OLD_DESTINATIONS).flatMap(([slug, to]) => [
        { source: `/destinations/${slug}`, destination: to, permanent: true },
        { source: `/en/destinations/${slug}`, destination: to, permanent: true },
        { source: `/hi/destinations/${slug}`, destination: `/hi${to}`, permanent: true },
      ]),
      { source: '/package-demo', destination: '/packages', permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      {
        source: '/photos/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default nextConfig;
