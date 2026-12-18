import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["mongoose", "nodemailer"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
