import type { NextConfig } from 'next';

const NODE_ENV = process.env.NODE_ENV ?? 'development';

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
      '*.md': {
        loaders: ['raw-loader'],
        as: '*.js',
      },
    },
  },

  output: 'export',
  trailingSlash: true,
  transpilePackages: ['@awesome-dsa/data', 'marked'],
  // GitHub Pages project site lives under /awesome-dsa/
  basePath: NODE_ENV === 'production' ? '/awesome-dsa' : '',
  assetPrefix: NODE_ENV === 'production' ? '/awesome-dsa' : '',
  images: { unoptimized: true },
};

export default nextConfig;
