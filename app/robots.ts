import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/klienti', '/api'],
    },
    sitemap: 'https://avtorska.com.mk/sitemap.xml',
  }
}

