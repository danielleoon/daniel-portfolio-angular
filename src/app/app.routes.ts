import { Routes } from '@angular/router';
import { AppRoute } from './domain/entities';

/** Mismas rutas que el `RouteConfiguration` de Flutter. */
export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () =>
      import('./presentation/pages/home/home.component').then(
        (m) => m.HomeComponent,
      ),
    title: 'Portafolio de Daniel León',
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./presentation/pages/placeholder/placeholder.component').then(
        (m) => m.PlaceholderComponent,
      ),
    data: { route: AppRoute.about, titleKey: 'ABOUT' },
  },
  {
    path: 'works',
    loadComponent: () =>
      import('./presentation/pages/placeholder/placeholder.component').then(
        (m) => m.PlaceholderComponent,
      ),
    data: { route: AppRoute.works, titleKey: 'WORKS' },
  },
  {
    path: 'experience',
    loadComponent: () =>
      import('./presentation/pages/placeholder/placeholder.component').then(
        (m) => m.PlaceholderComponent,
      ),
    data: { route: AppRoute.experience, titleKey: 'EXPERIENCE' },
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./presentation/pages/placeholder/placeholder.component').then(
        (m) => m.PlaceholderComponent,
      ),
    data: { route: AppRoute.contact, titleKey: 'CONTACT' },
  },
  {
    path: 'certifications',
    loadComponent: () =>
      import('./presentation/pages/placeholder/placeholder.component').then(
        (m) => m.PlaceholderComponent,
      ),
    data: { route: AppRoute.certifications, titleKey: 'CERTIFICATIONS' },
  },
  {
    path: 'privacy-policy',
    loadComponent: () =>
      import('./presentation/pages/placeholder/placeholder.component').then(
        (m) => m.PlaceholderComponent,
      ),
    data: { route: AppRoute.privacyPolicy, titleKey: 'PRIVACY_POLICY' },
  },
  {
    path: 'project-detail/:routeId',
    loadComponent: () =>
      import('./presentation/pages/placeholder/placeholder.component').then(
        (m) => m.PlaceholderComponent,
      ),
    data: { route: AppRoute.projectDetail, titleKey: 'PROJECT' },
  },
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: '**', redirectTo: 'home' },
];
