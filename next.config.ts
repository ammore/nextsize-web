import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for AWS S3 + CloudFront hosting (see code/infra).
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
