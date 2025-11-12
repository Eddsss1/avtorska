import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Услови за Користење | Македонска Авторска Агенција',
  description: 'Услови за користење на веб-страната.',
}

export default function TermsPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Услови за Користење
        </h1>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              1. Прифаќање на Условите
            </h2>
            <p className="text-gray-700">
              Со пристапување и користење на веб-страната avtorska.com.mk, вие се согласувате да ги почитувате
              и да бидете обврзани со овие Услови за користење.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              2. Користење на Веб-страната
            </h2>
            <p className="text-gray-700 mb-4">
              Можете да ја користите нашата веб-страна за:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Прегледување информации за нашите услуги</li>
              <li>Контактирање со нас</li>
              <li>Пристап до вести и ресурси</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              3. Интелектуална Сопственост
            </h2>
            <p className="text-gray-700">
              Сите содржини на веб-страната, вклучувајќи текстови, слики, логотипи и други материјали,
              се заштитени со авторски права и припаѓаат на Македонската Авторска Агенција или нејзините
              лиценцирани партнери.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              4. Ограничување на Одговорност
            </h2>
            <p className="text-gray-700">
              Ние не носиме одговорност за какви било директни, индиректни или последични штети што може
              да произлезат од користењето или неспособноста за користење на веб-страната.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              5. Измени на Условите
            </h2>
            <p className="text-gray-700">
              Задржуваме право да ги менуваме овие Услови за користење во секое време. Сите измени ќе бидат
              објавени на оваа страна.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              6. Контакт
            </h2>
            <p className="text-gray-700">
              За прашања поврзани со овие Услови за користење, контактирајте не на info@avtorska.com.mk.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

