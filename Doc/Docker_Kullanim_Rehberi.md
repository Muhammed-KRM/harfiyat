# Angular Docker Kullanım Rehberi

Angular projeniz artık Docker üzerinde çalışacak şekilde yapılandırıldı. Bilgisayarınıza Node.js kurmanıza gerek kalmadan projeyi geliştirebilirsiniz.

## Kurulum Özeti
- `Dockerfile`: Node.js 20 Alpine tabanlı imaj oluşturuldu.
- `docker-compose.yml`: Projeyi çalıştırmak ve dosya değişikliklerini anlık yansıtmak için yapılandırıldı.
- `.dockerignore`: Gereksiz dosyaların (node_modules vb.) imaja kopyalanması engellendi.

## Nasıl Kullanılır?

### 1. Projeyi Başlatma
Terminalde `frontend` klasörü içindeyken şu komutu çalıştırın:
```bash
docker-compose up -d
```
Bu komut arka planda uygulamayı başlatır. İlk açılışta paketlerin yüklenmesi ve derleme yapılması 1-2 dakika sürebilir.

### 2. Uygulamaya Erişim
Tarayıcınızda şu adrese gidin:
[http://localhost:4200](http://localhost:4200)

### 3. Geliştirme Yapma
Siz VS Code üzerinde kodları değiştirdiğinizde, Docker içindeki uygulama bunu algılar ve tarayıcıyı otomatik yeniler.

### 4. Projeyi Durdurma
Çalışmayı bitirdiğinizde kaynak tüketimini durdurmak için:
```bash
docker-compose down
```

## Disk Alanı Tasarrufu
Docker imajları yer kaplar ancak `node:20-alpine` oldukça küçüktür (~40MB). Her proje için ayrı Node.js kurmaktan daha temizdir.
Eğer disk alanını temizlemek isterseniz:
```bash
docker system prune
```
komutu ile kullanılmayan tüm verileri silebilirsiniz.
