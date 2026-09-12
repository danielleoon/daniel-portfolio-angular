import { Routes } from '@angular/router';

/** Mismas rutas que el `RouteConfiguration` de Flutter. */
export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () =>
      import('./presentation/pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Portafolio de Daniel León',
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./presentation/pages/about/about.component').then(
        (m) => m.AboutComponent,
      ),
    title: 'Sobre mí · Daniel León',
  },
  {
    path: 'works',
    loadComponent: () =>
      import('./presentation/pages/works/works.component').then(
        (m) => m.WorksComponent,
      ),
    title: 'Trabajos · Daniel León',
  },
  {
    path: 'experience',
    loadComponent: () =>
      import('./presentation/pages/experience/experience.component').then(
        (m) => m.ExperienceComponent,
      ),
    title: 'Experiencia · Daniel León',
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./presentation/pages/contact/contact.component').then(
        (m) => m.ContactComponent,
      ),
    title: 'Contacto · Daniel León',
  },
  {
    path: 'certifications',
    loadComponent: () =>
      import('./presentation/pages/certifications/certifications.component').then(
        (m) => m.CertificationsComponent,
      ),
    title: 'Certificaciones · Daniel León',
  },
  {
    path: 'privacy-policy',
    loadComponent: () =>
      import('./presentation/pages/privacy-policy/privacy-policy.component').then(
        (m) => m.PrivacyPolicyComponent,
      ),
    title: 'Política de Privacidad · Daniel León',
  },
  {
    path: 'project-detail/:routeId',
    loadComponent: () =>
      import('./presentation/pages/project-detail/project-detail.component').then(
        (m) => m.ProjectDetailComponent,
      ),
    title: 'Proyecto · Daniel León',
  },
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: '**', redirectTo: 'home' },
];
