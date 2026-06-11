import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Placeholder art ships as SVG. Real production photography (JPG/AVIF) will
    // not need this flag, but it is required for the local SVG placeholders to
    // pass through the next/image optimizer. CSP below blocks scripts in SVGs.
    dangerouslyAllowSVG: true,
    contentSecurityPolicy:
      "default-src 'self'; script-src 'none'; sandbox; style-src 'unsafe-inline'",
  },
};

export default nextConfig;
