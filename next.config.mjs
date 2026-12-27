const isDev = process.env.NODE_ENV === 'development';

/**
 *
 * Next.js puts inline scripts in every page. Allowing them by nonce would need
 * each page rendered per request, so 'unsafe-inline' is what keeps the site static.
 * React needs 'unsafe-eval' in development only.
 *
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // a new release has to be noticed on the next visit
      { source: '/sw.js', headers: [{ key: 'Cache-Control', value: 'no-cache' }] },
    ];
  },
  async redirects() {
    return [
      {
        source: '/',
        has: [{ type: 'header', key: 'accept-language', value: 'zh.*' }],
        destination: '/zh',
        permanent: false,
      },
      { source: '/', destination: '/en', permanent: false },
    ];
  },
};

export default nextConfig;
