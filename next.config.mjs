import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackFileSystemCacheForDev: false,
  },
  turbopack: {
    root: __dirname,
  },
  allowedDevOrigins: ['192.168.68.79'],
};

export default nextConfig;
