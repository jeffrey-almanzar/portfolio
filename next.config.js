/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static HTML export, deployed to GitHub Pages (jeffreyalmanzar.com).
  output: 'export',
  images: { unoptimized: true },
};

module.exports = nextConfig;
