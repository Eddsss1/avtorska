import { Metadata } from 'next'
import { FileText, Shield, Users, Briefcase, Award, Globe, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Услуги | Македонска Авторска Агенција',
  description: 'Професионални услуги за заштита на авторски права, изработка на договори и правна поддршка.',
}

const services = [
  {
    icon: FileText,
    title: 'Авторски Договори',
    description: 'Изработка и преглед на авторски договори за различни видови дела и креативни проекти.',
    features: [
      'Изработка на договори за авторски права',
      'Преглед и верификација на постоечки договори',
      'Консултации за условите на договорите',
      'Медијација во спорови за авторски права',
    ],
  },
  {
    icon: Shield,
    title: 'Заштита на Права',
    description: 'Правна заштита и застапување на авторски права пред надлежните институции.',
    features: [
      'Регистрација на авторски дела',
      'Правна застапка во спорови',
      'Заштита од копирање и незаконско користење',
      'Едукација за авторски права',
    ],
  },
  {
    icon: Users,
    title: 'Правни Консултации',
    description: 'Професионални правни консултации за автори, креатори и правни лица.',
    features: [
      'Консултации за авторски права',
      'Преглед на правни документи',
      'Стратешки совети за заштита',
      'Едукативни сесии',
    ],
  },
  {
    icon: Briefcase,
    title: 'Договори за Дело',
    description: 'Изработка на договори за изработка на дела и управување со авторски права.',
    features: [
      'Договори за изработка на дела',
      'Договори за пренос на права',
      'Договори за лиценцирање',
      'Договори за соработка',
    ],
  },
  {
    icon: Award,
    title: 'Лиценцирање',
    description: 'Управување со лиценци за користење на авторски дела и интелектуална сопственост.',
    features: [
      'Издавање лиценци',
      'Управување со постоечки лиценци',
      'Мониторинг на користењето',
      'Надлежност на лиценците',
    ],
  },
  {
    icon: Globe,
    title: 'Меѓународна Поддршка',
    description: 'Координација и поддршка за меѓународна заштита на авторски права.',
    features: [
      'Меѓународна регистрација',
      'Координација со странски агенции',
      'Поддршка за експорт/импорт права',
      'Превод и верификација на документи',
    ],
  },
]

export default function ServicesPage() {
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
              backgroundImage: 'url(/uslugi.jpg)'
            }}
          ></div>
          
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-primary-800/85 to-slate-900/90"></div>
          
          {/* Additional gradient overlay from bottom for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            Нашите Услуги
          </h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto text-center">
            Комплетни решенија за заштита и управување со авторски права
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white relative">
        {/* Decorative Elements */}
        <div className="absolute top-20 left-0 w-64 h-64 bg-primary-50 rounded-full opacity-30"></div>
        <div className="absolute bottom-20 right-0 w-80 h-80 bg-primary-100 rounded-full opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-8 h-8 text-primary-600" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        {service.title}
                      </h2>
                      <p className="text-gray-600 mb-4">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-2">
                        <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Подготвени сте да започнете?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Контактирајте не за бесплатна консултација и дознајте како можеме да ви помогнеме со заштитата на вашите авторски права.
          </p>
          <Link
            href="/kontakt"
            className="inline-flex items-center px-8 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Контактирај не
          </Link>
        </div>
      </section>
    </div>
  )
}

