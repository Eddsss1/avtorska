import Link from 'next/link'
import { Facebook, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Македонска Авторска Агенција
            </h3>
            <p className="text-sm">
              Професионални услуги за заштита на авторски права и правна поддршка за автори и креатори.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Брзи Линкови
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Почетна
                </Link>
              </li>
              <li>
                <Link href="/za-nas" className="hover:text-white transition-colors">
                  За нас
                </Link>
              </li>
              <li>
                <Link href="/uslugi" className="hover:text-white transition-colors">
                  Услуги
                </Link>
              </li>
              <li>
                <Link href="/novosti" className="hover:text-white transition-colors">
                  Новости
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="hover:text-white transition-colors">
                  Контакт
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Правни Информации
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privatnost" className="hover:text-white transition-colors">
                  Политика на Приватност
                </Link>
              </li>
              <li>
                <Link href="/uslovi" className="hover:text-white transition-colors">
                  Услови за Користење
                </Link>
              </li>
              <li>
                <Link href="/gdpr" className="hover:text-white transition-colors">
                  GDPR/ЗЗЛП
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Контакт
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Скопје, Македонија</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:+38912345678" className="hover:text-white transition-colors">
                  +389 12 345 678
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:info@avtorska.com.mk" className="hover:text-white transition-colors">
                  info@avtorska.com.mk
                </a>
              </li>
              <li className="flex items-center space-x-2 pt-2">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>
            © {currentYear} Македонска Авторска Агенција. Сите права се задржани.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

