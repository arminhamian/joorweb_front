import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  agentRules: false,
  output: 'standalone',
  transpilePackages: ['@joorweb/shared-ui'],
}

export default nextConfig
