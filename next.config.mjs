import path from 'path';
import { fileURLToPath } from 'url';
const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hostinger Node.js hosting: build with `npm run build`, start with `npm start` (runs server.js).
  poweredByHeader: false,
  reactStrictMode: true,
  webpack: (config) => { config.resolve.alias['@'] = path.join(root, 'src'); return config; },
};
export default nextConfig;
