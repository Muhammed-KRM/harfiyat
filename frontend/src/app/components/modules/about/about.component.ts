import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss', '../../../../styles.scss']
})
export class AboutComponent implements OnInit, AfterViewInit {

  constructor(
    private route: ActivatedRoute,
    private viewportScroller: ViewportScroller
  ) {}

  ngOnInit() {
    // Fragment'ı dinle ve otomatik scroll yap
    this.route.fragment.subscribe(fragment => {
      if (fragment) {
        setTimeout(() => {
          this.scrollToElement(fragment);
        }, 100);
      }
    });
  }

  ngAfterViewInit() {
    // Sayfa yüklendikten sonra fragment varsa scroll yap
    this.route.fragment.subscribe(fragment => {
      if (fragment) {
        setTimeout(() => {
          this.scrollToElement(fragment);
        }, 500);
      }
    });
  }

  private scrollToElement(elementId: string): void {
    const element = document.getElementById(elementId);
    if (element) {
      const offsetTop = element.offsetTop - 100; // Navbar yüksekliği için offset
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  }
}
