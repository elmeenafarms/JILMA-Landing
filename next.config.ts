import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Since eslint config in next.config is deprecated, use environment variable
  // ESLINT_NO_DEV_ERRORS=true is set in Vercel environment variables

  turbopack: {
    // Remove the 'root' property as it's not a valid option
    // root: __dirname,
  },

  typescript: {
    ignoreBuildErrors: true, // Temporarily ignore TypeScript errors
  },

  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [75, 50],
    minimumCacheTTL: 2678400,
    remotePatterns: [
      { hostname: "**.githubassets.com", protocol: "https" },
      { hostname: "**.githubusercontent.com", protocol: "https" },
      { hostname: "**.googleusercontent.com", protocol: "https" },
      { hostname: "**.ufs.sh", protocol: "https" },
      { hostname: "**.unsplash.com", protocol: "https" },
      { hostname: "api.github.com", protocol: "https" },
      { hostname: "utfs.io", protocol: "https" },
      { hostname: "via.placeholder.com", protocol: "https" },
      { hostname: "www.shutterstock.com", protocol: "https" },
      { hostname: "res.cloudinary.com", protocol: "https" },
    ],
  },
};

export default nextConfig;