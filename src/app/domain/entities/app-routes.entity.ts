/** Rutas del portafolio. Mismos paths que el `RouteConfiguration` de Flutter. */
export const AppRoute = {
  home: '/home',
  about: '/about',
  works: '/works',
  contact: '/contact',
  experience: '/experience',
  certifications: '/certifications',
  privacyPolicy: '/privacy-policy',
  projectDetail: '/project-detail',
} as const;

export type AppRoutePath = (typeof AppRoute)[keyof typeof AppRoute];
