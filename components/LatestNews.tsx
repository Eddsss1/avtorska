import Link from 'next/link'
import { Calendar, ArrowRight } from 'lucide-react'
import { format } from 'date-fns'
import { mk } from 'date-fns/locale'

// Mock data - in production this would come from a CMS or database
const latestNews = [
  {
    id: 1,
    title: 'Нова регулатива за авторски права во ЕУ',
    excerpt: 'Европската Унија донесе нови правила за заштита на авторски права...',
    date: new Date('2024-01-15'),
    category: 'Новости',
    slug: 'nova-regulativa-za-avtorski-prava',
  },
  {
    id: 2,
    title: 'Воркшоп за млади автори',
    excerpt: 'Организираме воркшоп за млади автори кои сакаат да научат за авторските права...',
    date: new Date('2024-01-10'),
    category: 'Настани',
    slug: 'vorkshop-za-mladi-avtori',
  },
  {
    id: 3,
    title: 'Партнерство со локални издавачи',
    excerpt: 'Склучивме партнерство со неколку локални издавачки куќи...',
    date: new Date('2024-01-05'),
    category: 'Партнерства',
    slug: 'partnerstvo-so-lokalni-izdavachi',
  },
]

const LatestNews = () => {
  return (
    <section className="py-20 bg-white relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%230284c7" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'}}></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Најнови Вести
            </h2>
            <p className="text-lg text-gray-600">
              Биди во тек со најновите информации за авторски права
            </p>
          </div>
          <Link
            href="/novosti"
            className="hidden md:flex items-center text-primary-600 hover:text-primary-700 font-semibold"
          >
            Сите вести
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestNews.map((news) => (
            <Link
              key={news.id}
              href={`/novosti/${news.slug}`}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                    {news.category}
                  </span>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    {format(news.date, 'd MMM yyyy', { locale: mk })}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-primary-600 transition-colors">
                  {news.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-3">
                  {news.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8 md:hidden">
          <Link
            href="/novosti"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold"
          >
            Сите вести
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default LatestNews

