import type { NextConfig } from 'next';

/**
 * US is served at the root (`/`), UK, AU and India under `/uk/`, `/au/` and `/in/`.
 * Internally every page lives under `app/[country]/`, so root URLs are
 * rewritten to `/us/...` and a direct `/us/...` request 308s back to the
 * clean root URL (one canonical URL per page, no duplicate content).
 */
// Folders and files that must never be rewritten: other countries, API, Next internals, static assets.
const OTHER_ROUTES = 'uk|au|in|ae|us|api|_next|brand|video|images|fonts|sitemap|robots|favicon';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  devIndicators: false, // hides the Next.js "N" dev badge (never shipped to production anyway)
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 640, 768, 1024, 1280, 1536],
  },
  async redirects() {
    return [{ source: '/us/:path*', destination: '/:path*', permanent: true }];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/us/' },
        { source: `/:path((?!(?:${OTHER_ROUTES})(?:/|$)).+)`, destination: '/us/:path' },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
