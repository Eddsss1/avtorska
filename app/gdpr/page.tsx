import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'GDPR/ЗЗЛП Усогласеност | Македонска Авторска Агенција',
  description: 'Информации за GDPR/ЗЗЛП усогласеност и заштита на лични податоци.',
}

export default function GDPRPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          GDPR/ЗЗЛП Усогласеност
        </h1>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Општа Регулатива за Заштита на Податоци (GDPR)
            </h2>
            <p className="text-gray-700 mb-4">
              Македонската Авторска Агенција е посветена на почитување и заштита на вашите лични податоци во
              согласност со Општата регулатива за заштита на податоци (GDPR) и Законот за заштита на лични податоци
              (ЗЗЛП) на Република Македонија.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Наши Обврски
            </h2>
            <p className="text-gray-700 mb-4">
              Како администратор на податоци, ние:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Ги обработуваме вашите лични податоци законски и фер</li>
              <li>Собираме само неопходни податоци за нашите услуги</li>
              <li>Ги заштитуваме вашите податоци со соодветни безбедносни мерки</li>
              <li>Ги почитуваме вашите права за пристап, корекција и бришење</li>
              <li>Не ги споделуваме вашите податоци со трети лица без ваша согласност</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Вашите Права
            </h2>
            <p className="text-gray-700 mb-4">
              Според GDPR/ЗЗЛП, имате следниве права:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">1. Право на Пристап</h3>
                <p className="text-gray-700">
                  Имате право да побарате информации за обработката на вашите лични податоци.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">2. Право на Корекција</h3>
                <p className="text-gray-700">
                  Можете да побарате корекција на неточни или нецелосни податоци.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">3. Право на Бришење</h3>
                <p className="text-gray-700">
                  Можете да побарате бришење на вашите лични податоци под одредени услови.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">4. Право на Ограничување</h3>
                <p className="text-gray-700">
                  Можете да побарате ограничување на обработката на вашите податоци.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">5. Право на Преносливост</h3>
                <p className="text-gray-700">
                  Можете да побарате вашите податоци во структуриран формат.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">6. Право на Приговор</h3>
                <p className="text-gray-700">
                  Можете да се приговорите против обработката на вашите податоци.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Колачиња и Согласност
            </h2>
            <p className="text-gray-700 mb-4">
              Нашата веб-страна користи колачиња за да ви обезбеди подобро корисничко искуство. Со користење на
              нашата веб-страна, вие се согласувате со користењето на колачињата согласно нашата Политика на
              Приватност.
            </p>
            <p className="text-gray-700">
              Можете да го контролирате или бришете колачиња во секое време преку подесувањата на вашиот прелистувач.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Контакт за Прашања за GDPR/ЗЗЛП
            </h2>
            <p className="text-gray-700 mb-4">
              Ако имате прашања или сакате да ги искористите вашите права, контактирајте не:
            </p>
            <p className="text-gray-700">
              Е-пошта: info@avtorska.com.mk<br />
              Телефон: +389 12 345 678<br />
              Адреса: Скопје, Македонија
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

