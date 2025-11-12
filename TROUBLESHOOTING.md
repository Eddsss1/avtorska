# Решавање на Проблеми - Avtorska.com.mk

**AI Модел: Claude Sonnet 4.5**

## Сликите не се појавуваат

### Проблем: Додадов слика во `public/` но не се гледа на страната

### Решение:

1. **Проверете го името на фајлот**
   - Име на фајл: `za nas.jpg` → Кодот бара: `za%20nas.jpg` (со URL encoding за празно место)
   - **Препорака:** Преименувајте ги фајловите без празни места: `za-nas.jpg`

2. **Рестартирајте го development server**
   ```bash
   # Стопирајте го серверот (Ctrl+C)
   npm run dev
   ```

3. **Hard refresh на прелистувачот**
   - Windows: `Ctrl + Shift + R` или `Ctrl + F5`
   - Mac: `Cmd + Shift + R`

4. **Проверете го патот**
   - Фајл мора да биде во: `E:\py\avtorska\public\`
   - Во кодот користете: `url(/ime-na-slika.jpg)`
   - Ако име има празно место: `url(/ime%20na%20slika.jpg)`

## Моментална Состојба на Слики

### Слики во `public/` фолдер:
- ✅ `pexels-mikhail-nilov-8730998.jpg` - Почетна страна (работи)
- ✅ `za nas.jpg` - За нас страна (користи `url(/za%20nas.jpg)`)

### Како да додадете нови слики:

1. Ставете ја сликата во `public/` фолдер
2. Преименувајте без празни места (користете `-` или `_`)
3. Во кодот користете:

```typescript
style={{
  backgroundImage: 'url(/ime-na-slika.jpg)'
}}
```

## Други Препораки

### Оптимални Имиња на Слики:
- ✅ `pocetna-hero.jpg`
- ✅ `za-nas.jpg`
- ✅ `uslugi-hero.jpg`
- ✅ `blog-banner.jpg`
- ✅ `kontakt-bg.jpg`

### Избегнувајте:
- ❌ `za nas.jpg` (празни места)
- ❌ `слика.jpg` (кирилица)
- ❌ `image#1.jpg` (специјални карактери)

## Development Server Команди

```bash
# Стартувај server
npm run dev

# Стопирај server
Ctrl + C

# Build за production
npm run build

# Production server
npm start
```

## Ако сликата сè уште не се појавува:

1. Проверете во Developer Tools (F12):
   - Console таб - има ли грешки?
   - Network таб - дали сликата се вчитува?

2. Проверете го патот во browser:
   - Отворете: `http://localhost:3000/za%20nas.jpg`
   - Ако се отвора сликата = патот е добар
   - Ако е 404 = преименувајте ја сликата

3. Проверете дали Next.js ги гледа измените:
   - Зачувајте го фајлот (`Ctrl+S`)
   - Проверете во terminal дали пишува "compiled successfully"

---

**Создадено со Claude Sonnet 4.5**

