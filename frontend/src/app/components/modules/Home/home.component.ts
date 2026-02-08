import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss', '../../../../styles.scss']
})
export class HomeComponent {
  features = [
    {
      title: 'Yat Kiralama',
      description: 'Özel donanımlı lüks yatlarımızla benzersiz bir deniz yolculuğuna çıkın.',
      icon: 'bi bi-water fs-1'
    },
    {
      title: 'Marina Hizmetleri',
      description: 'Modern altyapı ve güvenli bağlama yerleriyle yatınız için en iyi konaklama.',
      icon: 'bi bi-life-preserver fs-1'
    },
    {
      title: 'Teknik Servis',
      description: 'Uzman ekibimizle yatınızın bakım ve onarım ihtiyaçlarını karşılıyoruz.',
      icon: 'bi bi-tools fs-1'
    }
  ];

  // Makine görselleri ve başlıkları
  machineImages = [
    { src: 'assets/U17.jpg', alt: 'U17 (2 Tonluk Mini Ekskavatör)', title: 'U17 (2 Tonluk Mini Ekskavatör)', desc: 'En dar alanlarda bile çalışma imkânı sunan bu kompakt makine, özellikle girilmesi zor bahçe ve dam alanlarında idealdir. Bahçe düzenleme işlerinde sıkça tercih edilir.' },
    { src: 'assets/U35.jpg', alt: 'U35 (5 Tonluk Ekskavatör)', title: 'U35 (5 Tonluk Ekskavatör)', desc: 'Orta ölçekli hafriyat işlerinde kullanılır. Kanal kazma, tarla ve bahçe düzleme gibi uygulamalarda yüksek verimlilik sağlar.' },
    { src: 'assets/U80.jpg', alt: 'U80 (10 Tonluk Ekskavatör)', title: 'U80 (10 Tonluk Ekskavatör)', desc: 'Ağaç köklerini sökme, temel kazma ve bağ-bahçe düzenlemelerinde kullanılan güçlü bir makinadır. Geniş alanlarda etkili sonuçlar verir.' },
    { src: 'assets/U160.jpg', alt: 'U160 (18 Tonluk Ekskavatör)', title: 'U160 (18 Tonluk Ekskavatör)', desc: 'Büyük çaplı işler için uygundur. Temel kazma, kuyu açma, kök sökme ve geniş tarla düzenleme işlerinde tercih edilir. Güçlü yapısıyla ağır işlerin üstesinden gelir.' },
    { src: 'assets/Gaint.jpg', alt: 'Giant (Mini Lastikli Yükleyici)', title: 'Giant (Mini Lastikli Yükleyici)', desc: 'Özellikle dar alanlarda çalışmak için idealdir. Ön kovası sayesinde serme ve temizlik işlerinde yüksek manevra kabiliyeti sunar.' },
    { src: 'assets/telandır.jpg', alt: 'Telandır (Manitou - Teleskopik Forklift)', title: 'Telandır (Manitou - Teleskopik Forklift)', desc: '17 metreye kadar uzanabilen teleskopik kolu sayesinde malzeme taşıma ve yüksek katlara yük aktarma işlerinde kullanılır. Kova ve tırnak aparatıyla çok yönlüdür.' },
    { src: 'assets/MAN.jpg', alt: 'MAN (18m - 20m Çift Çeker Hafriyat Kamyonları)', title: 'MAN (18m - 20m Çift Çeker Hafriyat Kamyonları)', desc: 'Hafriyat taşıma işleriniz için yüksek kapasiteli, güçlü çift çeker kamyonlarımız ile hızlı ve güvenli taşımacılık sağlanır.' },
    { src: 'assets/Taşıyıcı.jpg', alt: 'Taşıyıcı Araç', title: 'Taşıyıcı Araç', desc: 'Her türlü nakliye ihtiyacınız için kullanılan çok amaçlı taşıma aracımızdır. Malzeme, ekipman ve iş makinesi transferlerinde görev alır.' }
  ];

  showModal = false;
  selectedImageIndex = 0;

  openModal(index: number) {
    this.selectedImageIndex = index;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  prevImage() {
    this.selectedImageIndex = (this.selectedImageIndex - 1 + this.machineImages.length) % this.machineImages.length;
  }

  nextImage() {
    this.selectedImageIndex = (this.selectedImageIndex + 1) % this.machineImages.length;
  }
}
