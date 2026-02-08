# Docker Temizlik ve Geri Yükleme Rehberi

Bu proje ile işiniz bittiğinde bilgisayarınızda yer kaplamaması için neleri silmeniz gerektiğini ve tekrar çalışmak istediğinizde projeyi nasıl geri getireceğinizi anlatan rehberdir.

## Önemli Bilgi
**Docker Desktop'ı kapatmak (X tuşuna basmak) hiçbir şeyi silmez.** Sadece sunucuyu durdurur. Dosyalar, imajlar ve konteynerler diskinizde yer kaplamaya devam eder.

---

## SENARYO 1: "Kısa bir ara veriyorum, yarın devam edeceğim."

Eğer yakın zamanda tekrar çalışacaksanız, her şeyi silmenize gerek yok. Sadece çalışan projeyi durdurmak yeterlidir.

**Ne Yapmalısın?**
1. Terminalde `frontend` klasörüne gelip şu komutu yaz:
   ```powershell
   docker-compose down
   ```
   **Bu ne yapar?** Çalışan projeyi durdurur ve konteyneri siler.
   **Bu ne yapmaz?** İndirilen Node.js dosyalarını (Image) silmez. Bu sayede bir sonraki sefer indirmekle uğraşmazsın.

**Geri Dönmek İçin:**
```powershell
docker-compose up -d
```
(Saniyeler içinde açılır)

---

## SENARYO 2: "Proje bitti, uzun süre çalışmayacağım. Yer açılsın."

Eğer bu proje ile işiniz tamamen bittiyse ve diskte boşuna 1-2 GB yer kaplamasın istiyorsanız temizlik yapabilirsiniz.

**Adım 1: Projeyi Durdur ve Sil**
```powershell
docker-compose down
```

**Adım 2: İmajı (Node.js vb.) Sil**
Bu proje için oluşturulan özel paketi ve Node.js altyapısını silmek için:
```powershell
docker rmi frontend-angular-app node:20-alpine
```
*Not: Eğer hata alırsanız veya "kullanımda" derse, Docker Desktop uygulamasından "Images" sekmesine gidip oradan çöp kutusu ikonuna basarak da silebilirsiniz.*

**Adım 3: Genel Temizlik (Opsiyonel)**
Docker üzerinde kullanmadığınız tüm kalıntıları temizlemek için:
```powershell
docker system prune -a
```
*(Bu komut size E/H (Y/N) sorusu soracaktır, 'y' yazıp entere basın. Bilgisayarınızdaki çalışmayan tüm Docker imajlarını temizler. Dikkat: Başka projeleriniz varsa onların da imajlarını silebilir!)*

---

## SENARYO 3: "Aylar sonra geri döndüm, nasıl çalıştıracağım?"

Her şeyi silmiş olsanız bile korkmayın. Proje dosyalarınız (kodlarınız) bilgisayarınızda durduğu sürece Docker her şeyi baştan kurabilir.

**Ne Yapmalısın?**
Sanki projeyi ilk kez kuruyormuşsun gibi şu komutu çalıştırman yeterli:

```powershell
docker-compose up -d --build
```

**Bu komut ne yapar?**
1. Node.js'i internetten tekrar indirir.
2. Proje paketlerini (`node_modules`) tekrar kurar.
3. Projeyi çalışır hale getirir.

*(Bu işlem internet hızınıza bağlı olarak 2-5 dakika sürebilir)*

---

## ÖZET TABLO

| Durum | Komut | Diskten Silinen | Geri Dönüş Süresi |
| :--- | :--- | :--- | :--- |
| **Kısa Ara** | `docker-compose down` | Konteyner | Çok Hızlı (Saniyeler) |
| **Tam Temizlik** | `docker-compose down` ve `docker rmi ...` | Konteyner + İmajlar (GB'larca yer) | Orta (İndirme gerekir) |
| **Geri Yükleme** | `docker-compose up -d --build` | - | - |
