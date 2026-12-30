import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next 16 blocks images from local addresses unless allowed (development only).
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },

      {
        protocol: "http",
        hostname: "localhost",
        port: "8080",
        pathname: "/media/uploads/**"
      },
       {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8080",
        pathname: "/media/uploads/**",
      },
    ],
  },
};

export default nextConfig;
