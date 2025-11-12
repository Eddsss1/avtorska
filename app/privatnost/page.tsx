import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Политика на Приватност | Македонска Авторска Агенција',
  description: 'Политика на приватност и заштита на лични податоци.',
}

export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Политика на Приватност
        </h1>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              1. Вовед
            </h2>
            <p className="text-gray-700 mb-4">
              Македонската Авторска Агенција (&quot;ние&quot;, &quot;нас&quot;, &quot;наша&quot;) се посветува на заштитата на вашата приватност.
              Оваа Политика на Приватност објаснува како ги собираме, користиме и заштитуваме вашите лични податоци
              кога користите нашата веб-страна avtorska.com.mk.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              2. Податоци што ги Собираме
            </h2>
            <p className="text-gray-700 mb-4">
              Може да собираме следниве видови на лични податоци:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Име и презиме</li>
              <li>Е-пошта адреса</li>
              <li>Телефонски број</li>
              <li>Информации за навигација и користење на веб-страната</li>
              <li>Информации за уредот и прелистувачот</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              3. Како ги Користиме Податоците
            </h2>
            <p className="text-gray-700 mb-4">
              Ги користиме собираните податоци за:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Обезбедување и подобрување на нашите услуги</li>
              <li>Одговорување на вашите прашања и барања</li>
              <li>Испраќање на важни информации за нашите услуги</li>
              <li>Соодветно со законските обврски</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              4. Колачиња (Cookies)
            </h2>
            <p className="text-gray-700 mb-4">
              Нашата веб-страна користи колачиња за да ви обезбеди подобро корисничко искуство. Можете да го контролирате
              користењето на колачињата преку подесувањата на вашиот прелистувач.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              5. Заштита на Податоците
            </h2>
            <p className="text-gray-700 mb-4">
              Ги спроведуваме соодветни технички и организациски мерки за заштита на вашите лични податоци од
              неовластен пристап, промена, откривање или уништување.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              6. Вашите Права
            </h2>
            <p className="text-gray-700 mb-4">
              Според GDPR/ЗЗЛП, имате право на:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Пристап до вашите лични податоци</li>
              <li>Корекција на неточни податоци</li>
              <li>Бришење на вашите податоци</li>
              <li>Ограничување на обработката</li>
              <li>Преносливост на податоците</li>
              <li>Приговор против обработка</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              7. Контакт
            </h2>
            <p className="text-gray-700 mb-4">
              За прашања поврзани со оваа Политика на Приватност, контактирајте не на:
            </p>
            <p className="text-gray-700">
              Е-пошта: info@avtorska.com.mk<br />
              Телефон: +389 12 345 678
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              8. Измени на Политиката
            </h2>
            <p className="text-gray-700">
              Задржуваме право да ја ажурираме оваа Политика на Приватност во секое време. Сите измени ќе бидат
              објавени на оваа страна со датум на последна ажурирање.
            </p>
            <p className="text-gray-700 mt-4">
              <strong>Последна ажурирање:</strong> Јануари 2024
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

