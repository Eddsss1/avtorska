import Link from 'next/link'
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react'

const ContactPreview = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Контактирајте не
          </h2>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Слободно не контактирајте за било какви прашања или консултации. Ние сме тука за да ви помогнеме.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Телефон</h3>
            <a href="tel:+38912345678" className="text-primary-100 hover:text-white transition-colors">
              +389 12 345 678
            </a>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Е-пошта</h3>
            <a href="mailto:info@avtorska.com.mk" className="text-primary-100 hover:text-white transition-colors">
              info@avtorska.com.mk
            </a>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Локација</h3>
            <p className="text-primary-100">Скопје, Македонија</p>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/kontakt"
            className="inline-flex items-center px-8 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Испрати порака
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ContactPreview

