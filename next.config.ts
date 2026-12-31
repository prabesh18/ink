import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // localhost:3000 is already taken by another app, so this site is opened
  // from the machine's LAN address. Next.js otherwise blocks the client
  // scripts those pages need for the hero slideshow, carousel autoplay,
  // and container reveals.
  allowedDevOrigins: ["192.168.101.2", "10.5.0.2", "laptop-00n6qhba"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
