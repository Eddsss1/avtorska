import { Metadata } from 'next'
import { Award, Users, Target, Heart, Shield, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'За нас | Македонска Авторска Агенција',
  description: 'Дознајте повеќе за Македонската Авторска Агенција, нашиот тим и нашата мисија за заштита на авторски права.',
}

const values = [
  {
    icon: Shield,
    title: 'Професионализам',
    description: 'Висок професионален стандард во сите наши услуги и консултации.',
  },
  {
    icon: Heart,
    title: 'Посветеност',
    description: 'Посветени сме на заштитата на правата на авторите и креаторите.',
  },
  {
    icon: Target,
    title: 'Интегритет',
    description: 'Работиме со висок степен на интегритет и етика во сите наши активности.',
  },
  {
    icon: Globe,
    title: 'Инклузивност',
    description: 'Поддржуваме разновидност и инклузивност во креативната заедница.',
  },
]

const teamStats = {
  totalEmployees: 11,
  highEducation: 7,
  totalAuthors: '88 000',
  totalClients: '11 000',
  avgInvoices: '21 000',
}

const qualifications = [
  'Магистер по право на интелектуална сопственост',
  'Магистер по деловно право',
  'Магистер по право - административна насока',
  '2 дипломирани правници со положен правосуден испит',
  '3 дипломирани правници со положен испит за овластен застапник за индустриска сопственост',
  '2 дипломирани економисти',
]

const languages = ['Англиски', 'Српски', 'Италијански', 'Француски', 'Шпански']

const famousAuthors = [
  'Блаже Конески', 'Ацо Шопов', 'Славко Јаневски', 'Васил Иљоски',
  'Димитар Кондовски', 'Никола Мартиновски', 'Димо Тодоровски',
  'Живко Чинго', 'Лазар Личеноски', 'Петар Мазев', 'Стале Попов', 'Ѓорѓи Абаџиев'
]

export default function AboutPage() {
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
              backgroundImage: 'url(/za%20nas.jpg)'
            }}
          ></div>
          
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-primary-800/85 to-slate-900/90"></div>
          
          {/* Additional gradient overlay from bottom for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            За Македонската Авторска Агенција
          </h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto text-center">
            Водечка организација во заштитата и промоцијата на авторските права во Македонија
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white relative">
        {/* Background Decoration */}
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-5">
          <div className="w-full h-full bg-gradient-to-l from-primary-100 to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Историја и Развој
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Основање</h3>
                  <p className="text-gray-700">
                    Во јануари <strong>1955 година</strong>, со седиште во Белград и застапништва во републиките, е основана <strong>Југословенска авторска агенција</strong>. Во Република Македонија, истата година е основано Авторска агенција - Застапништво за Македонија.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Трансформации</h3>
                  <p className="text-gray-700 mb-3">
                    Со донесувањето на Уставот на СФРЈ во 1974 година и промена на прописите за претпријатијата, Застапништвото за Македонија прераснува во ООЗТ Авторска агенција на Македонија.
                  </p>
                  <p className="text-gray-700">
                    По распадот на Југославија во 1991 година и осамостојувањето на Република Македонија, Агенцијата добива статус на акционерско друштво. Од 2001 година, се трансформира во друштво со ограничена одговорност.
                  </p>
                </div>

                <div className="bg-primary-50 p-6 rounded-lg border-l-4 border-primary-600">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">50 Години Традиција</h3>
                  <p className="text-gray-700">
                    Во текот на своето <strong>50-годишно постоење</strong>, Македонската авторска агенција активно учествувала во реализацијата на бројни авторски проекти и културни манифестации. Исто така, била одговорна за правно-финансиското регулирање на авторските права во важни национални проекти.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-primary-50 p-8 rounded-lg border border-primary-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Статистика</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Users className="w-8 h-8 text-primary-600 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-1">{teamStats.totalAuthors}</h4>
                    <p className="text-gray-700">Автори во евиденција</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Target className="w-8 h-8 text-primary-600 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-1">{teamStats.totalClients}</h4>
                    <p className="text-gray-700">Корисници во евиденција</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Award className="w-8 h-8 text-primary-600 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-1">{teamStats.avgInvoices}</h4>
                    <p className="text-gray-700">Просечен број на фактури (последни 3 години)</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Users className="w-8 h-8 text-primary-600 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-1">{teamStats.totalEmployees} Вработени</h4>
                    <p className="text-gray-700">{teamStats.highEducation} со високо образование и долгогодишно искуство</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Нашите Вредности
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Qualifications Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Нашиот Тим
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Qualifications */}
            <div className="bg-white border border-gray-200 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Award className="w-6 h-6 text-primary-600 mr-2" />
                Квалификации
              </h3>
              <div className="space-y-3">
                {qualifications.map((qual, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-700">{qual}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="bg-white border border-gray-200 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Globe className="w-6 h-6 text-primary-600 mr-2" />
                Странски Јазици за Комуникација
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {languages.map((lang, index) => (
                  <div key={index} className="flex items-center space-x-2 bg-primary-50 px-4 py-3 rounded-md">
                    <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                    <span className="text-gray-800 font-medium">{lang}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Famous Authors Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
            Соработка со Автори
          </h2>
          <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            Многубројни значајни автори кои оставиле неизбришлива трага во македонската култура биле корисници на услугите на Агенцијата:
          </p>
          
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {famousAuthors.map((author, index) => (
                <div key={index} className="text-center p-4 bg-gray-50 rounded-lg hover:bg-primary-50 transition-colors">
                  <p className="text-gray-800 font-medium">{author}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-gray-600 mt-6 italic">... и многу други</p>
          </div>
        </div>
      </section>
    </div>
  )
}

