import Hero from '@/components/Hero'
import Services from '@/components/Services'
import LatestNews from '@/components/LatestNews'
import AboutPreview from '@/components/AboutPreview'
import ContactPreview from '@/components/ContactPreview'

export default function Home() {
  return (
    <div>
      <Hero />
      <Services />
      <AboutPreview />
      <LatestNews />
      <ContactPreview />
    </div>
  )
}

