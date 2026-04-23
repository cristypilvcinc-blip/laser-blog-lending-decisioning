/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/webp', 'image/avif'],
  },
  async redirects() {
    return [
      { source: '/', destination: '/blog/lending-decisioning', permanent: false },
    ];
  },
};

module.exports = nextConfig;
