# Deployment Водич - Avtorska.com.mk

**AI Модел: Claude Sonnet 4.5**

## Deployment на VPS со FileZilla

### Чекор 1: Build на проектот

Прво, направете production build на вашиот локален компјутер:

```bash
cd E:\py\avtorska
npm run build
```

Ова ќе креира `.next` фолдер со оптимизирани фајлови за production.

### Чекор 2: Креирајте deployment package

Потребни фајлови и фолдери за VPS:

```
- .next/              (генериран од npm run build)
- public/             (сликите и статички фајлови)
- node_modules/       (алтернатива: npm install на серверот)
- package.json
- package-lock.json
- next.config.js
- .env (ако има)
```

### Чекор 3: Upload со FileZilla

1. **Конектирајте се на VPS** преку FileZilla
2. **Идете во web root фолдер** (обично `/var/www/html/` или `/home/username/public_html/`)
3. **Upload-ајте ги овие фајлови/фолдери:**
   - `public/` фолдер
   - `package.json`
   - `package-lock.json`
   - `next.config.js`
   - `app/` фолдер
   - `components/` фолдер
   - `lib/` фолдер
   - Сите други фајлови освен `node_modules/` и `.next/`

### Чекор 4: Инсталирање на серверот

Користете го **Web Terminal** на вашиот VPS:

```bash
# Одете во фолдерот на проектот
cd /var/www/html/avtorska   # или каде што го upload-навте

# Инсталирајте Node.js (ако го нема)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Проверете верзија
node --version
npm --version

# Инсталирајте dependencies
npm install

# Build проектот на серверот
npm run build

# Стартувајте го проектот
npm start
```

### Чекор 5: Конфигурирајте го серверот да работи на порт 80

#### Опција А: Користете PM2 (Препорачано)

```bash
# Инсталирајте PM2
sudo npm install -g pm2

# Стартувајте го проектот со PM2
pm2 start npm --name "avtorska" -- start

# Конфигурирајте PM2 да стартува на boot
pm2 startup
pm2 save

# Проверете статус
pm2 status
pm2 logs avtorska
```

#### Опција Б: Користете Nginx како Reverse Proxy

Креирајте nginx конфигурација:

```bash
sudo nano /etc/nginx/sites-available/avtorska.com.mk
```

Додадете ја следнава конфигурација:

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
    }
}
```

Активирајте ја конфигурацијата:

```bash
sudo ln -s /etc/nginx/sites-available/avtorska.com.mk /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Чекор 6: SSL Сертификат (HTTPS)

```bash
# Инсталирајте Certbot
sudo apt install certbot python3-certbot-nginx

# Добијте SSL сертификат
sudo certbot --nginx -d avtorska.com.mk -d www.avtorska.com.mk

# Auto-renewal
sudo certbot renew --dry-run
```

## Алтернативен Пристап: Static Export

Ако вашиот VPS не поддржува Node.js или сакате постандарден HTML:

### 1. Конфигурирајте за static export

Изменете `next.config.js`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Remove i18n config for static export
}

module.exports = nextConfig
```

### 2. Build static files

```bash
npm run build
```

Ова ќе креира `out/` фолдер со статички HTML/CSS/JS фајлови.

### 3. Upload преку FileZilla

Upload-ајте ги сите фајлови од `out/` фолдер директно во web root:
```
local: E:\py\avtorska\out\*
remote: /var/www/html/
```

⚠️ **Забелешка:** Static export нема да работи со:
- API routes
- Server-side authentication
- Dynamic routes со database

## Troubleshooting

### Проблем: "npm command not found"

```bash
# Инсталирајте Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Проблем: "Permission denied"

```bash
# Дајте пермисии на фолдерот
sudo chown -R $USER:$USER /var/www/html/avtorska
chmod -R 755 /var/www/html/avtorska
```

### Проблем: "Port 3000 already in use"

```bash
# Најдете го процесот
lsof -i :3000

# Убијте го процесот
kill -9 [PID]

# Или користете друг порт
PORT=3001 npm start
```

## Проверка дали работи

1. Во web terminal:
```bash
curl http://localhost:3000
```

2. Во browser:
```
http://вашиот-vps-ip:3000
```

3. Со домен (откако конфигурирате nginx):
```
http://avtorska.com.mk
```

## Брз Deployment (За FileZilla + Web Terminal)

```bash
# 1. На локалниот компјутер
npm run build

# 2. Upload преку FileZilla:
#    - package.json
#    - package-lock.json
#    - next.config.js
#    - app/
#    - components/
#    - lib/
#    - public/
#    - .next/ (ако е мал, инаку build на серверот)

# 3. Во Web Terminal на VPS:
cd /var/www/html/avtorska
npm install
npm run build  # ако не upload-навте .next/
npm start

# 4. Setup PM2 за автоматски restart:
sudo npm install -g pm2
pm2 start npm --name "avtorska" -- start
pm2 startup
pm2 save
```

## Production Environment Variables

Креирајте `.env.production` на серверот:

```env
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://avtorska.com.mk
```

## Препораки

✅ **Користете PM2** - за автоматски restart ако серверот се рестартира
✅ **Nginx reverse proxy** - за да работи на порт 80/443
✅ **SSL сертификат** - за HTTPS (задолжително)
✅ **Firewall** - отворете портови 80 и 443
✅ **Backup** - редовно backup-ирајте ја базата (кога ја додадете)

---

**Создадено со Claude Sonnet 4.5**

