/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
  },
  i18n: {
    locales: ['mk', 'en'],
    defaultLocale: 'mk',
    localeDetection: false,
  },
}

module.exports = nextConfig

