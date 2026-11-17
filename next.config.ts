import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  allowedDevOrigins: [
    "*.run.app",
    "*.asia-southeast1.run.app",
    "ais-dev-ei2ajfipwgiuvkr4ktbb46-567572546923.asia-southeast1.run.app",
    "ais-pre-ei2ajfipwgiuvkr4ktbb46-567572546923.asia-southeast1.run.app",
    "localhost",
    "127.0.0.1",
  ],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
