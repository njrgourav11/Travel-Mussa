import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      { protocol: 'https' as const, hostname: 'images.unsplash.com' },
      { protocol: 'https' as const, hostname: 'plus.unsplash.com' },
      { protocol: 'https' as const, hostname: 'source.unsplash.com' },
      { protocol: 'https' as const, hostname: 'res.cloudinary.com' },
    ],
  },
};

export default withNextIntl(nextConfig);
