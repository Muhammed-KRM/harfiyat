# Docker ile Angular Projesi Build Alma Rehberi

Bu rehber, projenizde değişiklik yaptıktan sonra **Node.js kurmadan** Docker kullanarak nasıl build alacağınızı anlatır.

## 1. Hazırlık
- **Docker Desktop** uygulamasının açık olduğundan emin olun.
- Bir terminal (PowerShell veya CMD) açın.

## 2. Proje Klasörüne Gitme
Terminalde projenin `frontend` klasörüne gidin:

```powershell
cd D:\siteler\harfiyat\KeremProject1\frontend
```

## 3. Docker Konteynerini Kontrol Etme
Öncelikle projenin Docker üzerinde çalışıp çalışmadığını kontrol edin:

```powershell
docker ps
```
Eğer listede `angular-frontend` görüyorsanız proje çalışıyordur. **Adım 4**'e geçin.
Eğer görünmüyorsa önce projeyi başlatın:

```powershell
docker-compose up -d
```
(Başlaması için 1-2 dakika bekleyin)

## 4. Build Komutunu Çalıştırma
Proje çalışıyorken şu komutu girerek build işlemini başlatın:

```powershell
docker exec angular-frontend npm run build
```

Bu komut şunları yapar:
1. `docker exec`: Çalışan konteynerin içine komut gönderir.
2. `angular-frontend`: Komutun gönderileceği konteynerin adıdır.
3. `npm run build`: Angular'ın standart build komutunu çalıştırır.

## 5. Sonuçları Alma
Komut tamamlandığında (yaklaşık 10-30 saniye sürer), derlenmiş dosyalar bilgisayarınızdaki şu klasöre otomatik olarak kopyalanır:

**Klasör:** `D:\siteler\harfiyat\KeremProject1\frontend\dist\frontend\browser`

Bu klasördeki dosyaları sunucunuza yükleyebilirsiniz.

---
**Özet Komutlar:**
```powershell
# 1. Klasöre git
cd D:\siteler\harfiyat\KeremProject1\frontend

# 2. Projeyi başlat (eğer kapalıysa)
docker-compose up -d

# 3. Build al
docker exec angular-frontend npm run build
```
