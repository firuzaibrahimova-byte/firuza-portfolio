/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the site builds to plain HTML/CSS/JS in /out,
  // so it runs on Vercel, Netlify or any static host.
  output: 'export',
  images: { unoptimized: true },
};

export default nextConfig;
