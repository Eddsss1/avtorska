'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Calendar, Search, Tag, User, ArrowRight, Eye } from 'lucide-react'
import { format } from 'date-fns'
import { mk } from 'date-fns/locale'
import ShareButtons from '@/components/ShareButtons'

// Mock data - во продукција ова би дошло од база на податоци
const allPosts = [
  {
    id: 1,
    title: 'Како да ги заштитите вашите авторски права',
    excerpt: 'Детален водич за заштита на интелектуална сопственост и авторски права во дигиталната ера.',
    content: 'Детален водич за заштита на интелектуална сопственост...',
    author: 'Марија Иванова',
    date: new Date('2024-01-20'),
    category: 'Совети',
    tags: ['авторски права', 'заштита', 'совети'],
    slug: 'kako-da-gi-zastitite-vashite-avtorski-prava',
    image: '/images/blog1.jpg',
    views: 245,
    featured: true,
  },
  {
    id: 2,
    title: '5 чекори за регистрација на авторско дело',
    excerpt: 'Едноставен процес за регистрација на вашите авторски дела пред надлежните институции.',
    content: 'Едноставен процес за регистрација...',
    author: 'Петар Петров',
    date: new Date('2024-01-18'),
    category: 'Водич',
    tags: ['регистрација', 'водич', 'процес'],
    slug: '5-chekori-za-registracija',
    image: '/images/blog2.jpg',
    views: 189,
    featured: false,
  },
  {
    id: 3,
    title: 'Авторски договори - што треба да знаете',
    excerpt: 'Основни информации за авторските договори, нивната важност и клучни елементи.',
    content: 'Основни информации за авторските договори...',
    author: 'Ана Стојанова',
    date: new Date('2024-01-15'),
    category: 'Правни Совети',
    tags: ['договори', 'право', 'совети'],
    slug: 'avtorski-dogovori-shto-treba-da-znaete',
    image: '/images/blog3.jpg',
    views: 312,
    featured: true,
  },
  {
    id: 4,
    title: 'Дигитални авторски права во 2024',
    excerpt: 'Новите предизвици и можности за авторите во дигиталниот век.',
    content: 'Новите предизвици и можности...',
    author: 'Марија Иванова',
    date: new Date('2024-01-12'),
    category: 'Анализа',
    tags: ['дигитални права', '2024', 'трендови'],
    slug: 'digitalni-avtorski-prava-2024',
    image: '/images/blog4.jpg',
    views: 156,
    featured: false,
  },
]

const categories = ['Сите', 'Совети', 'Водич', 'Правни Совети', 'Анализа']
const allTags = ['авторски права', 'заштита', 'совети', 'регистрација', 'водич', 'процес', 'договори', 'право', 'дигитални права', '2024', 'трендови']

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Сите')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === 'Сите' || post.category === selectedCategory
      const matchesTag = !selectedTag || post.tags.includes(selectedTag)
      return matchesSearch && matchesCategory && matchesTag
    })
  }, [searchQuery, selectedCategory, selectedTag])


  return (
    <div className="pt-24 pb-20 bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16 overflow-hidden min-h-[500px] flex items-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url(/blog.jpg)'
            }}
          ></div>
          
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-primary-800/85 to-slate-900/90"></div>
          
          {/* Additional gradient overlay from bottom for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Блог
          </h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto text-center">
            Совети, водичи и вести за авторски права и интелектуална сопственост
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Search */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Пребарај статии..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Category Filters */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Blog Posts */}
            {filteredPosts.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-gray-600 text-lg">
                  Не се пронајдени статии според вашите критериуми.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                  >
                    <div className="md:flex">
                      <div className="md:w-64 md:flex-shrink-0">
                        <div className="h-48 md:h-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                          <span className="text-white text-5xl">📄</span>
                        </div>
                      </div>
                      <div className="p-6 flex-1">
                        <div className="flex items-center space-x-2 mb-3">
                          <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                            {post.category}
                          </span>
                          <div className="flex items-center text-gray-500 text-sm">
                            <Calendar className="w-4 h-4 mr-1" />
                            {format(post.date, 'd MMMM yyyy', { locale: mk })}
                          </div>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-primary-600 transition-colors">
                          <Link href={`/blog/${post.slug}`}>
                            {post.title}
                          </Link>
                        </h2>
                        <p className="text-gray-600 mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span className="flex items-center">
                              <User className="w-4 h-4 mr-1" />
                              {post.author}
                            </span>
                            <span className="flex items-center">
                              <Eye className="w-4 h-4 mr-1" />
                              {post.views}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4">
                            <ShareButtons
                              url={`https://avtorska.com.mk/blog/${post.slug}`}
                              title={post.title}
                            />
                            <Link
                              href={`/blog/${post.slug}`}
                              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium text-sm"
                            >
                              Прочитај
                              <ArrowRight className="ml-1 w-4 h-4" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tags */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Tag className="w-5 h-5 mr-2 text-primary-600" />
                Тагови
              </h3>
              <div className="flex flex-wrap gap-2">
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      selectedTag === tag
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Popular Posts */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Популарни Статии
              </h3>
              <div className="space-y-4">
                {[...allPosts].sort((a, b) => b.views - a.views).slice(0, 5).map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="block group"
                  >
                    <h4 className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors mb-1 line-clamp-2">
                      {post.title}
                    </h4>
                    <div className="flex items-center text-sm text-gray-500">
                      <Eye className="w-3 h-3 mr-1" />
                      {post.views} прегледи
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact CTA */}
            <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg shadow-md p-6 text-white">
              <h3 className="text-xl font-bold mb-3">
                Треба ви помош?
              </h3>
              <p className="text-primary-100 mb-4">
                Контактирајте не за бесплатна консултација за вашите авторски права.
              </p>
              <Link
                href="/kontakt"
                className="inline-block w-full text-center px-4 py-2 bg-white text-primary-600 rounded-md hover:bg-gray-100 transition-colors font-medium"
              >
                Контактирај не
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

