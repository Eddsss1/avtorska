# Водич за Инсталација - Avtorska.com.mk

**AI Модел: Claude Sonnet 4.5**

## Чекори за Инсталација

### 1. Инсталација на зависности

```bash
npm install
```

Ова ќе ги инсталира сите потребни пакети од `package.json`.

### 2. Стартување на development server

```bash
npm run dev
```

Веб-страната ќе биде достапна на: `http://localhost:3000`

### 3. Build за production

```bash
npm run build
npm start
```

## Структура на Проектот

```
avtorska/
├── app/                          # Next.js App Router страници
│   ├── page.tsx                 # Почетна страна
│   ├── za-nas/                  # За нас страна
│   ├── uslugi/                  # Услуги страна
│   ├── blog/                    # 🆕 БЛОГ СТРАНИЦИ
│   │   ├── page.tsx            # Листа на блог статии
│   │   └── [slug]/page.tsx     # Поединечна статија
│   ├── novosti/                 # Новости (листа и детали)
│   ├── kontakt/                 # Контакт страна
│   ├── login/                   # Најава
│   ├── admin/                   # Админ панел
│   │   ├── page.tsx            # Главен админ dashboard
│   │   └── blog/               # 🆕 АДМИН БЛОГ
│   │       ├── page.tsx        # Управување со блог
│   │       └── new/page.tsx    # Нова статија
│   ├── klienti/                # Клиентска област (заштитено)
│   ├── privatnost/             # Политика на приватност
│   ├── gdpr/                   # GDPR/ЗЗЛП информација
│   ├── uslovi/                 # Услови за користење
│   ├── sitemap.ts              # SEO Sitemap
│   └── robots.ts               # SEO Robots.txt
│
├── components/                  # React компоненти
│   ├── Navigation.tsx          # Навигација (ажурирана со Блог)
│   ├── Footer.tsx              # Footer
│   ├── Hero.tsx                # Hero секција
│   ├── Services.tsx            # Услуги секција
│   ├── LatestNews.tsx          # Последни вести
│   ├── CookieConsent.tsx       # Cookie согласност
│   ├── ShareButtons.tsx        # Социјални share копчиња
│   ├── StructuredData.tsx      # Schema.org SEO
│   ├── BlogContactForm.tsx     # 🆕 КОНТАКТ ФОРМА ЗА БЛОГ
│   └── ...
│
├── lib/                         # Utilities и функции
│   └── auth.tsx                # Auth context
│
├── public/                      # Статички фајлови
│
├── package.json                # NPM зависности
├── next.config.js              # Next.js конфигурација
├── tailwind.config.ts          # Tailwind CSS конфигурација
├── tsconfig.json               # TypeScript конфигурација
├── README.md                   # Главна документација
├── BLOG_README.md              # 🆕 БЛОГ Документација
├── QUICKSTART.md               # Брз водич
└── INSTALLATION_GUIDE.md       # 🆕 Овој фајл

```

## Што е додадено во блог апдејтот?

### Нови Страници
✅ `/blog` - Листа на блог статии со пребарување и филтри
✅ `/blog/[slug]` - Поединечна статија со контакт форма
✅ `/admin/blog` - Управување со статии
✅ `/admin/blog/new` - Креирање нова статија

### Нови Компоненти
✅ `BlogContactForm` - Контакт форма на секоја статија

### Ажурирани Компоненти
✅ `Navigation` - Додаден "Блог" линк
✅ `app/admin/page.tsx` - Додадени блог акции
✅ `app/globals.css` - Додадени blog content стилови

## Демо Најави

### Администратор (за блог управување)
```
Е-пошта: admin@avtorska.com.mk
Лозинка: admin123
```

### Клиент
```
Е-пошта: client@example.com
Лозинка: client123
```

## Блог Функционалности

### За Посетителите
- Прегледување на блог статии
- Пребарување по наслов и содржина
- Филтрирање по категории (Совети, Водич, Правни Совети, Анализа)
- Филтрирање по тагови
- Социјално споделување (Facebook, Messenger, Twitter)
- Контакт форма на секоја статија
- Преглед на слични статии

### За Администраторите
- Креирање нови статии
- Уредување постоечки статии
- Бришење на статии
- Управување со статус (објавено/необјавено)
- Организација со категории и тагови
- HTML поддршка за форматирање
- Преглед на статистики (вкупно, објавени, необјавени, прегледи)

## Технологии

- **Next.js 14** - React framework со App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Modern CSS framework
- **React Hook Form** - Form management
- **Date-fns** - Date formatting
- **React Share** - Social sharing
- **Lucide React** - Icons

## Следни Чекори

1. **Инсталирајте зависности:** `npm install`
2. **Стартувајте проектот:** `npm run dev`
3. **Најавете се како админ:** `http://localhost:3000/login`
4. **Пристапете до блог админ:** `http://localhost:3000/admin/blog`
5. **Креирајте нова статија:** `http://localhost:3000/admin/blog/new`

## Production Setup

За production deployment, проверете го `README.md` за детални инструкции за:
- Интеграција на база на податоци
- Автентификација систем
- Email сервис
- Image upload
- Analytics
- Backup систем

## Поддршка

За прашања или поддршка:
- Е-пошта: info@avtorska.com.mk
- Телефон: +389 12 345 678

---

**Создадено со Claude Sonnet 4.5**

