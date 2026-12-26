import type { NextConfig } from "next";

// The site is fully static: export plain files (out/) that any host, including Cloudflare, can serve.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
