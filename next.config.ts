import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.dummyjson.com', // العلامتين ** تسمح بـ cdn.dummyjson.com و dummyjson.com معاً
      },{
protocol: 'https',
        hostname: 'lh3.googleusercontent.com'
      }
      
    ],
  },
};

export default nextConfig;