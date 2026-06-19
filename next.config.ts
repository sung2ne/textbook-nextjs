import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        pathname: "/**",
      },
      {
        // 와일드카드로 모든 서브도메인 허용
        protocol: "https",
        hostname: "**.example.com",
      },
    ],
  },
};

export default nextConfig;
