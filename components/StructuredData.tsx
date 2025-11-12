export default function StructuredData() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Македонска Авторска Агенција',
    url: 'https://avtorska.com.mk',
    logo: 'https://avtorska.com.mk/logo.png',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+389-12-345-678',
      contactType: 'customer service',
      email: 'info@avtorska.com.mk',
      areaServed: 'MK',
      availableLanguage: ['mk', 'en'],
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Скопје',
      addressCountry: 'MK',
    },
    sameAs: [
      'https://www.facebook.com/avtorska',
    ],
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Македонска Авторска Агенција',
    url: 'https://avtorska.com.mk',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://avtorska.com.mk/novosti?search={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  )
}
