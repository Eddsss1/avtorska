# Наоѓање на Web Root Фолдер на VPS

**AI Модел: Claude Sonnet 4.5**

## Команди за наоѓање на web root:

```bash
# 1. Проверете каде сте сега
pwd

# 2. Проверете ги можните локации
ls -la /var/www/
ls -la /home/admin/
ls -la /usr/share/nginx/
ls -la /home/*/public_html/

# 3. Најдете го nginx/apache config
cat /etc/nginx/sites-enabled/default
# или
cat /etc/apache2/sites-enabled/000-default.conf

# 4. Листајте го home фолдерот
ls -la ~/
```

## Типични Web Root Локации:

- `/var/www/html/` (Apache/Nginx - Ubuntu/Debian)
- `/var/www/` (Nginx)
- `/usr/share/nginx/html/` (Nginx - CentOS/RHEL)
- `/home/admin/public_html/` (cPanel/shared hosting)
- `/home/admin/htdocs/` (Plesk)
- `/opt/lampp/htdocs/` (XAMPP)

## Ако не постои, креирајте го:

```bash
sudo mkdir -p /var/www/html
sudo chown -R $USER:$USER /var/www/html
cd /var/www/html
```

## Најбезбедно: Користете го home фолдерот

```bash
cd ~
mkdir avtorska
cd avtorska
```

Потоа продолжете со deployment тука!

