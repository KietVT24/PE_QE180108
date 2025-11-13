import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    // Disable image optimization to allow all external domains
    // Since we're using unoptimized prop, this allows any external image
    unoptimized: false,
    remotePatterns: [
      // Google Images and services
      {
        protocol: 'https',
        hostname: '**.gstatic.com',
      },
      {
        protocol: 'https',
        hostname: '**.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: '**.googleapis.com',
      },
      // CDN and cloud services
      {
        protocol: 'https',
        hostname: '**.cloudfront.net',
      },
      {
        protocol: 'https',
        hostname: '**.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: '**.cloudflare.com',
      },
      {
        protocol: 'https',
        hostname: '**.cdnjs.com',
      },
      {
        protocol: 'https',
        hostname: '**.jsdelivr.net',
      },
      // Image hosting services
      {
        protocol: 'https',
        hostname: '**.imgur.com',
      },
      {
        protocol: 'https',
        hostname: '**.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      // Social media
      {
        protocol: 'https',
        hostname: '**.fbcdn.net',
      },
      {
        protocol: 'https',
        hostname: '**.facebook.com',
      },
      {
        protocol: 'https',
        hostname: '**.instagram.com',
      },
      {
        protocol: 'https',
        hostname: '**.twimg.com',
      },
      {
        protocol: 'https',
        hostname: '**.twitter.com',
      },
      {
        protocol: 'https',
        hostname: '**.x.com',
      },
      {
        protocol: 'https',
        hostname: '**.pinimg.com',
      },
      {
        protocol: 'https',
        hostname: '**.pinterest.com',
      },
      {
        protocol: 'https',
        hostname: '**.redd.it',
      },
      {
        protocol: 'https',
        hostname: '**.reddit.com',
      },
      // E-commerce and book services
      {
        protocol: 'https',
        hostname: '**.amazon.com',
      },
      {
        protocol: 'https',
        hostname: '**.amazon-adsystem.com',
      },
      {
        protocol: 'https',
        hostname: '**.cdn-amazon.com',
      },
      {
        protocol: 'https',
        hostname: '**.goodreads.com',
      },
      {
        protocol: 'https',
        hostname: '**.bookdepository.com',
      },
      {
        protocol: 'https',
        hostname: '**.bookshop.org',
      },
      {
        protocol: 'https',
        hostname: '**.barnesandnoble.com',
      },
      {
        protocol: 'https',
        hostname: '**.ebay.com',
      },
      {
        protocol: 'https',
        hostname: '**.ebayimg.com',
      },
      {
        protocol: 'https',
        hostname: '**.ebaystatic.com',
      },
      {
        protocol: 'https',
        hostname: '**.rakuten.com',
      },
      {
        protocol: 'https',
        hostname: '**.rakuten-static.com',
      },
      // News and media
      {
        protocol: 'https',
        hostname: '**.wikimedia.org',
      },
      {
        protocol: 'https',
        hostname: '**.wikipedia.org',
      },
      {
        protocol: 'https',
        hostname: '**.nytimes.com',
      },
      {
        protocol: 'https',
        hostname: '**.nyt.com',
      },
      {
        protocol: 'https',
        hostname: '**.bbc.com',
      },
      {
        protocol: 'https',
        hostname: '**.bbci.co.uk',
      },
      // Development and hosting
      {
        protocol: 'https',
        hostname: '**.github.com',
      },
      {
        protocol: 'https',
        hostname: '**.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: '**.wordpress.com',
      },
      {
        protocol: 'https',
        hostname: '**.wp.com',
      },
      {
        protocol: 'https',
        hostname: '**.medium.com',
      },
      {
        protocol: 'https',
        hostname: '**.mediumcdn.com',
      },
      // Local development
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};

export default nextConfig;
