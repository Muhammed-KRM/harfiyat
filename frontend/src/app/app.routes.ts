import { Routes } from '@angular/router';
import { HomeComponent } from './components/modules/Home/home.component';
import { AboutComponent } from './components/modules/about/about.component';
import { CompletedProjectsComponent } from './components/modules/completed-projects/completed-projects.component';
import { ContactComponent } from './components/modules/contact/contact.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Ana Sayfa'
  },
  {
    path: 'about',
    component: AboutComponent,
    title: 'Hakkımızda'
  },
  {
    path: 'completed-projects',
    component: CompletedProjectsComponent,
    title: 'Tamamlanan Projeler'
  },
  {
    path: 'contact',
    component: ContactComponent,
    title: 'İletişim'
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];
