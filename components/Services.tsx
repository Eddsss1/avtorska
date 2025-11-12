import Link from 'next/link'
import { FileText, Shield, Users, Briefcase, Award, Globe } from 'lucide-react'

const services = [
  {
    icon: FileText,
    title: 'Авторски Договори',
    description: 'Изработка и преглед на авторски договори за различни видови дела и креативни проекти.',
  },
  {
    icon: Shield,
    title: 'Заштита на Права',
    description: 'Правна заштита и застапување на авторски права пред надлежните институции.',
  },
  {
    icon: Users,
    title: 'Консултации',
    description: 'Професионални правни консултации за автори, креатори и правни лица.',
  },
  {
    icon: Briefcase,
    title: 'Договори за Дело',
    description: 'Изработка на договори за изработка на дела и управување со авторски права.',
  },
  {
    icon: Award,
    title: 'Лиценцирање',
    description: 'Управување со лиценци за користење на авторски дела и интелектуална сопственост.',
  },
  {
    icon: Globe,
    title: 'Меѓународна Поддршка',
    description: 'Координација и поддршка за меѓународна заштита на авторски права.',
  },
]

const Services = () => {
  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full -translate-y-1/2 translate-x-1/2 opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-50 rounded-full translate-y-1/2 -translate-x-1/2 opacity-30"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Нашите Услуги
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Комплетни решенија за заштита и управување со авторски права
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {service.description}
                </p>
                <Link
                  href="/uslugi"
                  className="text-primary-600 hover:text-primary-700 font-medium text-sm"
                >
                  Дознај повеќе →
                </Link>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/uslugi"
            className="inline-flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Види ги сите услуги
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Services

