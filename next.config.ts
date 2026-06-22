/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Keeps your static site build active
  images: {
    unoptimized: true, // This line disables optimization and fixes the error instantly!
  },
};

export default nextConfig;