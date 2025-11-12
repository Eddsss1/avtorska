import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Calendar, ArrowLeft } from 'lucide-react'
import { format } from 'date-fns'
import { mk } from 'date-fns/locale'
import ShareButtons from '@/components/ShareButtons'

// Mock data - in production this would come from a CMS or database
const newsData: Record<string, any> = {
  'nova-regulativa-za-avtorski-prava': {
    id: 1,
    title: 'Нова регулатива за авторски права во ЕУ',
    content: `
      <p>Европската Унија донесе нови правила за заштита на авторски права кои ќе влијаат на авторите и креаторите во Македонија. Новите правила предвидуваат подобрена заштита и поедноставен процес за регистрација.</p>
      
      <p>Ова е важен чекор напред во заштитата на интелектуалната сопственост. Новите правила ќе овозможат:</p>
      
      <ul>
        <li>Подобрена заштита на авторските права</li>
        <li>Поедноставен процес за регистрација</li>
        <li>Подобрена координација меѓу земјите-членки</li>
        <li>Подобрена едукација за авторските права</li>
      </ul>
      
      <p>Македонската Авторска Агенција е подготвена да помогне на авторите и креаторите да се адаптираат на новите правила и да ги искористат сите предности што тие ги нудат.</p>
    `,
    date: new Date('2024-01-15'),
    category: 'Новости',
    slug: 'nova-regulativa-za-avtorski-prava',
  },
  'vorkshop-za-mladi-avtori': {
    id: 2,
    title: 'Воркшоп за млади автори',
    content: `
      <p>Организираме воркшоп за млади автори кои сакаат да научат за авторските права и како да ги заштитат своите дела.</p>
      
      <p>Воркшопот ќе се одржи на 25 јануари и ќе опфати различни теми поврзани со авторските права, вклучувајќи:</p>
      
      <ul>
        <li>Основна регулатива за авторски права</li>
        <li>Како да се регистрира авторско дело</li>
        <li>Заштита од незаконско копирање</li>
        <li>Авторски договори и лиценцирање</li>
      </ul>
      
      <p>Пријавувањето е бесплатно, но бројот на места е ограничен. За пријавување, контактирајте не на info@avtorska.com.mk.</p>
    `,
    date: new Date('2024-01-10'),
    category: 'Настани',
    slug: 'vorkshop-za-mladi-avtori',
  },
  'partnerstvo-so-lokalni-izdavachi': {
    id: 3,
    title: 'Партнерство со локални издавачи',
    content: `
      <p>Склучивме партнерство со неколку локални издавачки куќи за подобрување на заштитата на авторските права.</p>
      
      <p>Ова партнерство ќе овозможи подобра координација и поддршка за авторите. Преку ова партнерство, авторите ќе можат да:</p>
      
      <ul>
        <li>Добијат поддршка за регистрација на авторски права</li>
        <li>Добијат правни консултации</li>
        <li>Добијат помош за договори со издавачите</li>
        <li>Добијат поддршка за заштита од незаконско копирање</li>
      </ul>
      
      <p>Ние сме возбудени за ова партнерство и очекуваме да видиме позитивни резултати во иднина.</p>
    `,
    date: new Date('2024-01-05'),
    category: 'Партнерства',
    slug: 'partnerstvo-so-lokalni-izdavachi',
  },
  'nova-webstrana': {
    id: 4,
    title: 'Нова веб-страна за авторска агенција',
    content: `
      <p>Лансиравме нова модерна веб-страна која ќе овозможи подобар пристап до информации и услуги.</p>
      
      <p>Новата веб-страна е оптимизирана за мобилни уреди и вклучува различни нови функционалности, вклучувајќи:</p>
      
      <ul>
        <li>Подобрена навигација</li>
        <li>Пребарување на вести</li>
        <li>Онлајн контакт форма</li>
        <li>Заштитени области за клиенти</li>
        <li>Поддршка за повеќе јазици</li>
      </ul>
      
      <p>Ве молиме да ја разгледате новата веб-страна и да не дадете ваши коментари и предлози.</p>
    `,
    date: new Date('2024-01-01'),
    category: 'Новости',
    slug: 'nova-webstrana',
  },
}

export async function generateStaticParams() {
  return Object.keys(newsData).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const news = newsData[params.slug]
  if (!news) {
    return {
      title: 'Вести не пронајдена',
    }
  }

  return {
    title: `${news.title} | Македонска Авторска Агенција`,
    description: news.content.replace(/<[^>]*>/g, '').substring(0, 160),
  }
}

export default function NewsArticlePage({ params }: { params: { slug: string } }) {
  const news = newsData[params.slug]

  if (!news) {
    notFound()
  }

  return (
    <div className="pt-24 pb-20">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/novosti"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Назад кон вести
        </Link>

        <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
          <div className="mb-6">
            <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded">
              {news.category}
            </span>
            <div className="flex items-center text-gray-500 text-sm mt-4">
              <Calendar className="w-4 h-4 mr-2" />
              {format(news.date, 'd MMMM yyyy', { locale: mk })}
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {news.title}
          </h1>

          <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-200">
            <ShareButtons
              url={`https://avtorska.com.mk/novosti/${news.slug}`}
              title={news.title}
            />
          </div>

          <div
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: news.content }}
          />
        </div>
      </article>
    </div>
  )
}

