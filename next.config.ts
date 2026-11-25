import type { NextConfig } from 'next'

// Fully static site: `next build` writes plain HTML/CSS/JS to ./out,
// which GitHub Pages serves as-is (see .github/workflows/deploy.yml).
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true },
  poweredByHeader: false,
}

export default nextConfig
