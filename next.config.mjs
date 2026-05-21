/** @type {import('next').NextConfig} */
const upstream =
  typeof process.env.API_UPSTREAM_ORIGIN === 'string' && process.env.API_UPSTREAM_ORIGIN.trim()
    ? process.env.API_UPSTREAM_ORIGIN.trim().replace(/\/+$/, '')
    : 'http://127.0.0.1:3000';

const nextConfig = {
  /** Imagem Docker menor e `node server.js` oficial (ver Dockerfile). */
  output: 'standalone',
  async rewrites() {
    if (typeof process.env.NEXT_PUBLIC_API_URL === 'string' && process.env.NEXT_PUBLIC_API_URL.trim()) {
      return [];
    }
    return [{ source: '/api/:path*', destination: `${upstream}/api/:path*` }];
  },
};

export default nextConfig;
