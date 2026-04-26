/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'svgl.app',
        pathname: '/library/**',
      },
    ],
  },
}

export default nextConfig
