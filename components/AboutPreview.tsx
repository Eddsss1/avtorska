import Link from 'next/link'
import { ArrowRight, Award, Users, Target } from 'lucide-react'

const AboutPreview = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg shadow-xl flex items-center justify-center">
              <div className="text-center">
                <svg className="w-24 h-24 mx-auto text-primary-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <p className="text-primary-700 font-semibold text-lg">Тимска Работа</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary-100 rounded-lg -z-10"></div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              За Македонската Авторска Агенција
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Македонската Авторска Агенција е водечка организација во заштитата и промоцијата на авторските права во Македонија. Со долгогодишно искуство и тим од експерти, ние обезбедуваме комплетна правна поддршка за автори, креатори и правни лица.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Нашата мисија е да го зајакнеме авторското право и да го заштитиме интелектуалниот труд на сите креатори во Македонија.
            </p>
            <Link
              href="/za-nas"
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold text-lg"
            >
              Дознај повеќе за нас
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Stats with Images */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-primary-50 p-6 rounded-lg">
            <Award className="w-10 h-10 text-primary-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">15+</h3>
            <p className="text-gray-600">Години искуство</p>
          </div>
          <div className="bg-primary-50 p-6 rounded-lg">
            <Users className="w-10 h-10 text-primary-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">500+</h3>
            <p className="text-gray-600">Задоволни клиенти</p>
          </div>
          <div className="bg-primary-50 p-6 rounded-lg">
            <Target className="w-10 h-10 text-primary-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">1000+</h3>
            <p className="text-gray-600">Успешни случаи</p>
          </div>
          <div className="bg-primary-50 p-6 rounded-lg">
            <Award className="w-10 h-10 text-primary-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">50+</h3>
            <p className="text-gray-600">Партнери</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutPreview

