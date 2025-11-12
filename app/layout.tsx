import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import CookieConsent from '@/components/CookieConsent'
import StructuredData from '@/components/StructuredData'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: 'Македонска Авторска Агенција | Avtorska.com.mk',
  description: 'Професионални услуги за заштита на авторски права, изработка на авторски договори и правна поддршка за автори и креатори во Македонија.',
  keywords: 'авторска агенција, авторски права, договори, македонија',
  authors: [{ name: 'Македонска Авторска Агенција' }],
  openGraph: {
    title: 'Македонска Авторска Агенција',
    description: 'Професионални услуги за заштита на авторски права',
    url: 'https://avtorska.com.mk',
    siteName: 'Avtorska.com.mk',
    locale: 'mk_MK',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="mk">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0284c7" />
      </head>
      <body className={inter.className}>
        <StructuredData />
        <Providers>
          <Navigation />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <CookieConsent />
        </Providers>
      </body>
    </html>
  )
}

