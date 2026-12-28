import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets other devices on the home network use the dev preview.
  allowedDevOrigins: ["192.168.1.*"],
  images: { qualities: [75, 90] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
