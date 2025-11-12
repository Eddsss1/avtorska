'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Calendar, Search, Filter, ArrowRight } from 'lucide-react'
import { format } from 'date-fns'
import { mk } from 'date-fns/locale'
import ShareButtons from '@/components/ShareButtons'

// Mock data - in production this would come from a CMS or database
const allNews = [
  {
    id: 1,
    title: 'Нова регулатива за авторски права во ЕУ',
    excerpt: 'Европската Унија донесе нови правила за заштита на авторски права кои ќе влијаат на авторите и креаторите во Македонија. Новите правила предвидуваат подобрена заштита и поедноставен процес за регистрација.',
    content: 'Европската Унија донесе нови правила за заштита на авторски права кои ќе влијаат на авторите и креаторите во Македонија. Новите правила предвидуваат подобрена заштита и поедноставен процес за регистрација. Ова е важен чекор напред во заштитата на интелектуалната сопственост.',
    date: new Date('2024-01-15'),
    category: 'Новости',
    slug: 'nova-regulativa-za-avtorski-prava',
    image: '/images/news1.jpg',
  },
  {
    id: 2,
    title: 'Воркшоп за млади автори',
    excerpt: 'Организираме воркшоп за млади автори кои сакаат да научат за авторските права и како да ги заштитат своите дела.',
    content: 'Организираме воркшоп за млади автори кои сакаат да научат за авторските права и како да ги заштитат своите дела. Воркшопот ќе се одржи на 25 јануари и ќе опфати различни теми поврзани со авторските права.',
    date: new Date('2024-01-10'),
    category: 'Настани',
    slug: 'vorkshop-za-mladi-avtori',
    image: '/images/news2.jpg',
  },
  {
    id: 3,
    title: 'Партнерство со локални издавачи',
    excerpt: 'Склучивме партнерство со неколку локални издавачки куќи за подобрување на заштитата на авторските права.',
    content: 'Склучивме партнерство со неколку локални издавачки куќи за подобрување на заштитата на авторските права. Ова партнерство ќе овозможи подобра координација и поддршка за авторите.',
    date: new Date('2024-01-05'),
    category: 'Партнерства',
    slug: 'partnerstvo-so-lokalni-izdavachi',
    image: '/images/news3.jpg',
  },
  {
    id: 4,
    title: 'Нова веб-страна за авторска агенција',
    excerpt: 'Лансиравме нова модерна веб-страна која ќе овозможи подобар пристап до информации и услуги.',
    content: 'Лансиравме нова модерна веб-страна која ќе овозможи подобар пристап до информации и услуги. Новата веб-страна е оптимизирана за мобилни уреди и вклучува различни нови функционалности.',
    date: new Date('2024-01-01'),
    category: 'Новости',
    slug: 'nova-webstrana',
    image: '/images/news4.jpg',
  },
]

const categories = ['Сите', 'Новости', 'Настани', 'Партнерства']

export default function NewsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Сите')

  const filteredNews = useMemo(() => {
    return allNews.filter((news) => {
      const matchesSearch = news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        news.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === 'Сите' || news.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  return (
    <div className="pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20 overflow-hidden min-h-[500px] flex items-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url(/news.jpg)'
            }}
          ></div>
          
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-primary-800/85 to-slate-900/90"></div>
          
          {/* Additional gradient overlay from bottom for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            Новости и Вести
          </h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto text-center">
            Биди во тек со најновите информации за авторски права и наши активности
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Пребарај вести..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? 'bg-primary-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredNews.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                Не се пронајдени вести според вашите критериуми.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredNews.map((news) => (
                <article
                  key={news.id}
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
                    <h2 className="text-xl font-semibold text-gray-900 mb-3 hover:text-primary-600 transition-colors">
                      <Link href={`/novosti/${news.slug}`}>
                        {news.title}
                      </Link>
                    </h2>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {news.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <Link
                        href={`/novosti/${news.slug}`}
                        className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium text-sm"
                      >
                        Прочитај повеќе
                        <ArrowRight className="ml-1 w-4 h-4" />
                      </Link>
                      <ShareButtons
                        url={`https://avtorska.com.mk/novosti/${news.slug}`}
                        title={news.title}
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

