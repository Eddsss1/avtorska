# Deployment само преку Web Terminal

**AI Модел: Claude Sonnet 4.5**

## 🚀 Метод 1: Git Push (Најлесно)

### На локалниот компјутер:

```bash
cd E:\py\avtorska

# Иницијализирајте Git (ако го немате)
git init
git add .
git commit -m "Initial commit - Avtorska website"

# Пуштете на GitHub
# Креирајте ново репо на github.com и потоа:
git remote add origin https://github.com/VASE-KORISNICKO-IME/avtorska.git
git branch -M main
git push -u origin main
```

### На VPS (Web Terminal):

```bash
# Одете во web root
cd /var/www/html/

# Clone-ајте го проектот
git clone https://github.com/VASE-KORISNICKO-IME/avtorska.git
cd avtorska

# Инсталирајте dependencies
npm install

# Build
npm run build

# Стартувајте
npm start
```

---

## 🚀 Метод 2: wget/curl од локален server

### На локалниот компјутер:

```bash
cd E:\py\avtorska

# Креирајте ZIP архива
tar -czf avtorska.tar.gz --exclude=node_modules --exclude=.next --exclude=.git .

# Или користете 7-Zip на Windows:
# Десен клик на фолдер → 7-Zip → Add to archive → avtorska.zip
```

### Upload ZIP на некаде (Google Drive, Dropbox, итн.)

1. Upload-ајте `avtorska.zip` на Google Drive
2. Добијте shareable link
3. Конвертирајте го во direct download link

### На VPS (Web Terminal):

```bash
cd /var/www/html/

# Download-ајте го архивот
wget "DIRECT-DOWNLOAD-LINK" -O avtorska.zip

# Распакувајте
unzip avtorska.zip -d avtorska
cd avtorska

# Инсталирајте и стартувајте
npm install
npm run build
npm start
```

---

## 🚀 Метод 3: Креирајте го директно на серверот (Најбрзо за мали проекти)

### На VPS (Web Terminal):

```bash
# Одете во web root
cd /var/www/html/
mkdir avtorska
cd avtorska

# Креирајте package.json
cat > package.json << 'EOF'
{
  "name": "avtorska-website",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "^14.0.4",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "next-auth": "^4.24.5",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "react-hook-form": "^7.49.2",
    "zod": "^3.22.4",
    "@hookform/resolvers": "^3.3.2",
    "lucide-react": "^0.303.0",
    "date-fns": "^3.0.6",
    "react-share": "^4.4.1",
    "next-intl": "^3.5.0",
    "js-cookie": "^3.0.5"
  },
  "devDependencies": {
    "@types/node": "^20.10.6",
    "@types/react": "^18.2.46",
    "@types/react-dom": "^18.2.18",
    "@types/bcryptjs": "^2.4.6",
    "@types/jsonwebtoken": "^9.0.5",
    "@types/js-cookie": "^3.0.6",
    "typescript": "^5.3.3",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.32",
    "autoprefixer": "^10.4.16",
    "eslint": "^8.56.0",
    "eslint-config-next": "^14.0.4"
  }
}
EOF

# Инсталирајте
npm install

# Креирајте ги фолдерите
mkdir -p app components lib public

# Потоа копирајте ги фајловите од локален компјутер...
```

⚠️ **Ова е долго, не го препорачувам.**

---

## 🎯 ПРЕПОРАЧАНО РЕШЕНИЕ: Git Method

Ова е **најлесниот начин** со само Web Terminal:

### 1. На локален компјутер (еднаш):

```bash
cd E:\py\avtorska
git init
git add .
git commit -m "Initial commit"
```

Креирајте GitHub репо и push-нете.

### 2. На VPS (Web Terminal):

```bash
cd /var/www/html/
git clone https://github.com/VASE-KORISNICKO-IME/avtorska.git
cd avtorska
npm install
npm run build
npm install -g pm2
pm2 start npm --name "avtorska" -- start
pm2 save
```

### 3. За идни updates:

**Локално:**
```bash
git add .
git commit -m "Update"
git push
```

**На VPS:**
```bash
cd /var/www/html/avtorska
git pull
npm install
npm run build
pm2 restart avtorska
```

---

## 🆘 Ако Git не работи

Користете **SCP** (ако имате SSH пристап) или upload на **Google Drive/Dropbox** и download со `wget`.

### Google Drive метод:

1. Upload `avtorska.zip` на Google Drive
2. Share → Get link → Copy
3. На VPS:
```bash
# Конвертирајте Google Drive link во direct download
# https://drive.google.com/file/d/FILE_ID/view
# →
# https://drive.google.com/uc?export=download&id=FILE_ID

wget "https://drive.google.com/uc?export=download&id=FILE_ID" -O avtorska.zip
unzip avtorska.zip
```

---

**Создадено со Claude Sonnet 4.5**

