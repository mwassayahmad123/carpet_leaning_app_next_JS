/** @type {import('next').NextConfig} */
const nextConfig = {
  // Matches the URL format in the SEO plan: /about/, /services/carpet-cleaning/ etc.
  trailingSlash: true,
  experimental: {
    // Inline the (small) Tailwind CSS into the HTML so it doesn't block first render on mobile.
    inlineCss: true,
  },
  images: {
    // Avoid 502 on /_next/image when the host image optimizer is unavailable or misconfigured
    // (common on some Netlify / serverless setups). Images load as normal static URLs instead.
    unoptimized: true,
    // If you use next/image quality other than defaults (Next.js 16+), keep allowed values here.
    qualities: [75, 90],
  },
  async redirects() {
    return [
      // No standalone services index yet — send visitors to the homepage services overview.
      { source: '/services/', destination: '/#services', permanent: false },
      // Blog post moved to the slug in the reoptimised article (Nov 2026).
      {
        source: '/blog/how-often-should-carpets-be-professionally-cleaned/',
        destination: '/blog/how-often-should-you-get-carpets-professionally-cleaned/',
        permanent: true,
      },
      // Mattress yellowing post removed (Dec 2026) — send visitors to the mattress cleaning service instead.
      {
        source: '/blog/why-do-mattresses-turn-yellow/',
        destination: '/services/mattress-cleaning/',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      // Browsers request /favicon.ico by default; serve existing logo to avoid 404
      { source: '/favicon.ico', destination: '/logo.webp' },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'index, follow',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
