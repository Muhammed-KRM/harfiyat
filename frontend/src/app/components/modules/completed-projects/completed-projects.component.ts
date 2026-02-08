import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-completed-projects',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './completed-projects.component.html',
  styleUrl: './completed-projects.component.scss'
})
export class CompletedProjectsComponent {
  galleryImages = [
    { src: 'assets/h1.jpg', alt: 'Galeri Resmi 1' },
    { src: 'assets/h2.jpg', alt: 'Galeri Resmi 2' },
    { src: 'assets/h3.jpg', alt: 'Galeri Resmi 3' },
    { src: 'assets/h4.jpg', alt: 'Galeri Resmi 4' },
    { src: 'assets/h5.jpg', alt: 'Galeri Resmi 5' },
    { src: 'assets/h6.jpg', alt: 'Galeri Resmi 6' },
    { src: 'assets/h7.jpg', alt: 'Galeri Resmi 7' },
    { src: 'assets/h8.jpg', alt: 'Galeri Resmi 8' },
    { src: 'assets/h9.jpg', alt: 'Galeri Resmi 9' },
    { src: 'assets/h10.jpg', alt: 'Galeri Resmi 10' },
    { src: 'assets/h11.jpg', alt: 'Galeri Resmi 11' },
    { src: 'assets/h12.jpg', alt: 'Galeri Resmi 12' }
  ];

  selectedImage: { src: string; alt: string } | null = null;
  isModalOpen = false;
  currentIndex = 0;

  openModal(image: { src: string; alt: string }): void {
    this.currentIndex = this.galleryImages.findIndex(img => img.src === image.src);
    this.selectedImage = image;
    this.isModalOpen = true;
    document.body.style.overflow = 'hidden'; // Scroll'u engelle
  }

  closeModal(): void {
    this.selectedImage = null;
    this.isModalOpen = false;
    document.body.style.overflow = 'auto'; // Scroll'u geri aç
  }

  previousImage(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    } else {
      this.currentIndex = this.galleryImages.length - 1; // Son resme git
    }
    this.selectedImage = this.galleryImages[this.currentIndex];
  }

  nextImage(): void {
    if (this.currentIndex < this.galleryImages.length - 1) {
      this.currentIndex++;
    } else {
      this.currentIndex = 0; // İlk resme git
    }
    this.selectedImage = this.galleryImages[this.currentIndex];
  }

  onModalClick(event: Event): void {
    // Modal overlay'e tıklandığında modalı kapat
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }

  onKeyDown(event: KeyboardEvent): void {
    if (!this.isModalOpen) return;

    switch (event.key) {
      case 'Escape':
        this.closeModal();
        break;
      case 'ArrowLeft':
        this.previousImage();
        break;
      case 'ArrowRight':
        this.nextImage();
        break;
    }
  }

  get isFirstImage(): boolean {
    return this.currentIndex === 0;
  }

  get isLastImage(): boolean {
    return this.currentIndex === this.galleryImages.length - 1;
  }
}
