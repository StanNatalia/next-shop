/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStictMode: true,
  env: { NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL },
  images: {
    domains: ["fakestoreapi.com"],
  },
};

export default nextConfig;
