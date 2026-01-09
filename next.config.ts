import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "zazewelz.com",
        pathname: "/cdn/shop/**",
      },
    ],
  },
};

export default nextConfig;
