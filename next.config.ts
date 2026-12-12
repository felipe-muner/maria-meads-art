import type { NextConfig } from "next";

// The site is exported as plain files into `out/`, so any web host can serve it.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
