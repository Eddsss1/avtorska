import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Calendar, ArrowLeft, User, Eye, Tag } from 'lucide-react'
import { format } from 'date-fns'
import { mk } from 'date-fns/locale'
import ShareButtons from '@/components/ShareButtons'
import BlogContactForm from '@/components/BlogContactForm'

// Mock data - во продукција ова би дошло од база на податоци
const blogData: Record<string, any> = {
  'kako-da-gi-zastitite-vashite-avtorski-prava': {
    id: 1,
    title: 'Како да ги заштитите вашите авторски права',
    content: `
      <p class="text-lg text-gray-700 mb-6">Заштитата на авторските права е клучна за секој креатор, автор или уметник. Во овој водич, ќе ви објасниме како да ги заштитите вашите дела од неовластено користење.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">Што се авторски права?</h2>
      <p class="text-gray-700 mb-4">Авторските права се правна заштита која им припаѓа на создавачите на оригинални дела. Тие им даваат право на авторите да контролираат како нивните дела се користат.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">Чекори за заштита</h2>
      <ol class="list-decimal list-inside space-y-3 text-gray-700 mb-6">
        <li><strong>Документирајте го вашето дело</strong> - Чувајте докази за датумот на создавање</li>
        <li><strong>Регистрирајте го делото</strong> - Поднесете барање до надлежната институција</li>
        <li><strong>Користете знак за авторски права</strong> - Додадете © симбол на вашите дела</li>
        <li><strong>Правете договори</strong> - Секогаш имајте писмени договори за користење</li>
        <li><strong>Следете го користењето</strong> - Редовно проверувајте дали некој ги користи вашите дела</li>
      </ol>
      
      <div class="bg-primary-50 border-l-4 border-primary-600 p-6 my-8">
        <h3 class="text-lg font-semibold text-gray-900 mb-2">💡 Совет</h3>
        <p class="text-gray-700">Не чекајте да станете жртва на кршење на авторските права. Превентивната заштита е секогаш подобра од подоцнежните правни постапки.</p>
      </div>
      
      <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">Што да правите ако вашите права се прекршени?</h2>
      <p class="text-gray-700 mb-4">Ако некој ги користи вашите дела без дозвола:</p>
      <ul class="list-disc list-inside space-y-2 text-gray-700 mb-6">
        <li>Документирајте го кршењето</li>
        <li>Контактирајте го прекршителот со барање да престане</li>
        <li>Консултирајте се со правен експерт</li>
        <li>Размислете за правни постапки</li>
      </ul>
      
      <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">Како можеме да ви помогнеме?</h2>
      <p class="text-gray-700 mb-4">Македонската Авторска Агенција нуди комплетни услуги за заштита на авторски права. Контактирајте не за бесплатна консултација.</p>
    `,
    author: 'Марија Иванова',
    date: new Date('2024-01-20'),
    category: 'Совети',
    tags: ['авторски права', 'заштита', 'совети'],
    slug: 'kako-da-gi-zastitite-vashite-avtorski-prava',
    views: 245,
  },
  '5-chekori-za-registracija': {
    id: 2,
    title: '5 чекори за регистрација на авторско дело',
    content: `
      <p class="text-lg text-gray-700 mb-6">Регистрацијата на авторско дело е важен чекор за формална заштита. Следете ги овие едноставни чекори.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">Чекор 1: Подготовка на документацијата</h2>
      <p class="text-gray-700 mb-4">Соберете ги сите потребни документи и информации за вашето дело.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">Чекор 2: Пополнување на формуларот</h2>
      <p class="text-gray-700 mb-4">Точно пополнете го формуларот за регистрација.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">Чекор 3: Приложување на примерок</h2>
      <p class="text-gray-700 mb-4">Приложете примерок или опис на вашето дело.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">Чекор 4: Плаќање на таксата</h2>
      <p class="text-gray-700 mb-4">Платете ја административната такса за регистрација.</p>
      
      <h2 class="text-2xl font-bold text-gray-900 mb-4 mt-8">Чекор 5: Следење на статусот</h2>
      <p class="text-gray-700 mb-4">Редовно проверувајте го статусот на вашето барање.</p>
    `,
    author: 'Петар Петров',
    date: new Date('2024-01-18'),
    category: 'Водич',
    tags: ['регистрација', 'водич', 'процес'],
    slug: '5-chekori-za-registracija',
    views: 189,
  },
}

export async function generateStaticParams() {
  return Object.keys(blogData).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = blogData[params.slug]
  if (!post) {
    return { title: 'Статија не пронајдена' }
  }

  return {
    title: `${post.title} | Блог | Македонска Авторска Агенција`,
    description: post.content.replace(/<[^>]*>/g, '').substring(0, 160),
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogData[params.slug]

  if (!post) {
    notFound()
  }

  const relatedPosts = Object.values(blogData)
    .filter((p: any) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3)

  return (
    <div className="pt-24 pb-20 bg-gray-50">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Назад кон блог
        </Link>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Header */}
          <div className="aspect-video bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
            <span className="text-white text-8xl">📝</span>
          </div>

          <div className="p-8 md:p-12">
            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded">
                {post.category}
              </span>
              <div className="flex items-center text-gray-500 text-sm">
                <User className="w-4 h-4 mr-1" />
                {post.author}
              </div>
              <div className="flex items-center text-gray-500 text-sm">
                <Calendar className="w-4 h-4 mr-1" />
                {format(post.date, 'd MMMM yyyy', { locale: mk })}
              </div>
              <div className="flex items-center text-gray-500 text-sm">
                <Eye className="w-4 h-4 mr-1" />
                {post.views} прегледи
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {post.title}
            </h1>

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2 mb-6 pb-6 border-b border-gray-200">
              <Tag className="w-4 h-4 text-gray-400" />
              {post.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Share Buttons */}
            <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-200">
              <span className="text-sm text-gray-600">Сподели:</span>
              <ShareButtons
                url={`https://avtorska.com.mk/blog/${post.slug}`}
                title={post.title}
              />
            </div>

            {/* Content */}
            <div
              className="prose prose-lg max-w-none blog-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Author Info */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-primary-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {post.author}
                  </h3>
                  <p className="text-gray-600">Експерт за авторски права</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="mt-12">
          <BlogContactForm postTitle={post.title} />
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Слични Статии
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost: any) => (
                <Link
                  key={relatedPost.id}
                  href={`/blog/${relatedPost.slug}`}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="aspect-video bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                    <span className="text-white text-4xl">📄</span>
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                      {relatedPost.category}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900 mt-2 mb-2 line-clamp-2">
                      {relatedPost.title}
                    </h3>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="w-3 h-3 mr-1" />
                      {format(relatedPost.date, 'd MMM', { locale: mk })}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  )
}

