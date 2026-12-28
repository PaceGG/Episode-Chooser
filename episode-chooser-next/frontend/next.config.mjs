export default {
  ...(process.env.NODE_ENV === 'development'
    ? {
        async rewrites() {
          return [
            {
              source: '/api/steam/',
              destination: 'https://store.steampowered.com/api/storesearch/?l=en&cc=us',
            },
          ]
        },
      }
    : { output: 'export' }),
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  images: { unoptimized: true },
  devIndicators: false,
  poweredByHeader: false,
  experimental: { cpus: 3, optimizePackageImports: ['@mui/material', '@mui/icons-material'] },
}
