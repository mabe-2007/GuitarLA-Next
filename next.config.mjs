/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  reactStrictMode: true,

  images: {
    formats: ['image/avif', 'image/webp'],
    domains: ['res.cloudinary.com'],
  }
};

export default nextConfig;
