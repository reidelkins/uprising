/** @type {import('next').NextConfig} */
const nextConfig = {
  // MVP: don't let lint warnings block the Vercel build.
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
