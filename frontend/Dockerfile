# Node.js LTS alpine imajını kullan
FROM node:20-alpine

# Çalışma dizinini ayarla
WORKDIR /app

# Paket dosyalarını kopyala
COPY package.json package-lock.json ./

# Bağımlılıkları yükle
# --legacy-peer-deps bazen versiyon uyuşmazlıklarını çözer, güvenli olması için ekliyorum
RUN npm install --legacy-peer-deps

# Angular CLI'ı global olarak yükle (opsiyonel ama bazen gereklidir)
RUN npm install -g @angular/cli

# Tüm proje dosyalarını kopyala
COPY . .

# Angular varsayılan portu
EXPOSE 4200

# Uygulamayı başlat
# --host 0.0.0.0: Konteyner dışından erişim için şart
# --poll 2000: Windows dosya sistemi değişikliklerini algılamak için gerekli
CMD ["npm", "start", "--", "--host", "0.0.0.0", "--poll", "2000", "--disable-host-check"]
