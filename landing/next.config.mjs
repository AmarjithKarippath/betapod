/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // http -> https and www -> apex redirects live in middleware.ts.
};

export default nextConfig;
