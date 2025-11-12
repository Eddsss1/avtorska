# Брз Deployment Водич - FileZilla + Web Terminal

**AI Модел: Claude Sonnet 4.5**

## Чекор по Чекор Инструкции

### 📦 Чекор 1: Подготовка на Локалниот Компјутер

```bash
cd E:\py\avtorska
npm run build
```

Ова креира production-готов код во `.next/` фолдер.

### 📤 Чекор 2: Upload со FileZilla

**Конектирај се на VPS** и upload-ај ги овие фајлови/фолдери:

#### Задолжителни Фајлови:
```
✅ package.json
✅ package-lock.json
✅ next.config.js
✅ tsconfig.json
✅ tailwind.config.ts
✅ postcss.config.js
```

#### Задолжителни Фолдери:
```
✅ app/                  (сите страници)
✅ components/           (сите компоненти)
✅ lib/                  (auth и helpers)
✅ public/               (слики и статички фајлови)
✅ .next/                (build output - опционално, може да build-ате на серверот)
```

#### НЕ Upload-ајте:
```
❌ node_modules/        (премногу фајлови, инсталирајте на серверот)
❌ .git/                (не е потребно)
❌ README*.md           (опционално)
```

**Destination на VPS:**
```
/var/www/html/avtorska/
```
или каде што ви е web root фолдерот.

### 💻 Чекор 3: Команди во Web Terminal

Откако upload-ате, отворете го **Web Terminal** на вашиот VPS и извршете:

```bash
# 1. Одете во фолдерот на проектот
cd /var/www/html/avtorska

# 2. Инсталирајте ги зависностите
npm install

# 3. Build проектот (ако не upload-навте .next/)
npm run build

# 4. Тестирајте го
npm start
```

Ако работи, ќе видите:
```
> avtorska-website@1.0.0 start
> next start

- ready started server on 0.0.0.0:3000, url: http://localhost:3000
```

### 🔧 Чекор 4: Конфигурирајте PM2 (за автоматски старт)

```bash
# Инсталирајте PM2 глобално
npm install -g pm2

# Стартувајте го проектот
pm2 start npm --name "avtorska" -- start

# Конфигурирајте автоматски старт
pm2 startup
pm2 save

# Проверете статус
pm2 status
pm2 logs avtorska
```

**PM2 Команди:**
```bash
pm2 stop avtorska      # Стопирај
pm2 restart avtorska   # Рестартирај
pm2 delete avtorska    # Избриши
pm2 logs avtorska      # Прегледај логови
```

### 🌐 Чекор 5: Nginx Конфигурација

Креирајте nginx config:

```bash
sudo nano /etc/nginx/sites-available/avtorska.com.mk
```

Вметнете:

```nginx
server {
    listen 80;
    server_name avtorska.com.mk www.avtorska.com.mk;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Активирајте:

```bash
sudo ln -s /etc/nginx/sites-available/avtorska.com.mk /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 🔒 Чекор 6: SSL Сертификат (HTTPS)

```bash
# Инсталирајте Certbot
sudo apt update
sudo apt install certbot python3-certbot-nginx

# Добијте бесплатен SSL
sudo certbot --nginx -d avtorska.com.mk -d www.avtorska.com.mk

# Тестирајте auto-renewal
sudo certbot renew --dry-run
```

## 🚀 Алтернатива: Static Export (Поедноставно)

Ако VPS не поддржува Node.js или сакате поедноставно:

### 1. Променете `next.config.js`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
}

module.exports = nextConfig
```

### 2. Build static files:

```bash
npm run build
```

Ова креира `out/` фолдер со чисти HTML/CSS/JS фајлови.

### 3. Upload `out/` содржината:

Преку FileZilla, upload-ајте ги **сите фајлови** од `E:\py\avtorska\out\` во web root:

```
Local:  E:\py\avtorska\out\*
Remote: /var/www/html/
```

⚠️ **Ограничувања на Static Export:**
- ❌ Нема server-side код
- ❌ Нема API routes
- ❌ Нема server-side authentication (login ќе треба да се редизајнира)
- ❌ Нема dynamic routes без pre-rendering

## 📋 Чеклиста пред Deployment

```
✅ npm run build - работи без грешки
✅ Сите слики се во public/
✅ Environment variables се конфигурирани
✅ Database конекција (ако има)
✅ Email сервис конфигуриран (за контакт форма)
✅ Backup план
```

## 🔍 Troubleshooting

### "Module not found" грешка:
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### "Permission denied":
```bash
sudo chown -R $USER:$USER /var/www/html/avtorska
chmod -R 755 /var/www/html/avtorska
```

### Next.js не се стартува:
```bash
# Проверете дали Node.js е инсталиран
node --version

# Проверете дали портот е слободен
lsof -i :3000

# Проверете логови
pm2 logs avtorska
```

## 📱 Тестирање

Откако deploy-ате:

1. **Тестирајте локално на VPS:**
   ```bash
   curl http://localhost:3000
   ```

2. **Тестирајте со IP:**
   ```
   http://YOUR_VPS_IP:3000
   ```

3. **Тестирајте со домен:**
   ```
   http://avtorska.com.mk
   ```

## 🎯 Препорачан Пристап за Вас

Бидејќи имате само FileZilla + Web Terminal:

**Најдобро решение:**

1. **Build локално:**
   ```bash
   npm run build
   ```

2. **Upload преку FileZilla:**
   - Сите фајлови освен `node_modules/`

3. **Во Web Terminal:**
   ```bash
   npm install
   npm start
   ```

4. **Инсталирајте PM2:**
   ```bash
   npm install -g pm2
   pm2 start npm --name "avtorska" -- start
   pm2 save
   ```

Готово! 🎉

---

**Создадено со Claude Sonnet 4.5**

