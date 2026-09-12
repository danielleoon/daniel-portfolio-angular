/** Un proyecto del portafolio. Puerto del `ProjectItemData` de Flutter. */
export interface Project {
  readonly id: string;
  /** Slug usado en la URL `/project-detail/:routeId`. */
  readonly routeId: string;
  readonly title: string;
  readonly subtitle: string;
  readonly category: string;
  readonly platform: string;
  readonly portfolioDescription: string;

  /** Qué problema resolvía: sin esto, un proyecto es solo una captura bonita. */
  readonly problem: string;
  /** Resultados verificables. Si un proyecto no tiene ninguno, no entra al sitio. */
  readonly impact: readonly string[];
  /** Cómo está construido por dentro. */
  readonly architecture: string;
  /** Decisiones técnicas que lo hacen interesante: IoT, protocolos, seguridad… */
  readonly highlights: readonly string[];
  readonly technologyUsed?: string;
  readonly designer?: string;

  /** Portada mostrada en las listas. */
  readonly image: string;
  /**
   * `false` cuando el proyecto todavía no tiene capturas propias. La vista
   * dibuja entonces una portada con el color de la marca en lugar de repetir
   * una imagen genérica en varias tarjetas a la vez.
   */
  readonly hasCover: boolean;
  readonly coverUrl: string;
  readonly projectAssets: readonly string[];

  /** Color que pinta el bloque bajo la portada al hacer hover. */
  readonly primaryColor: string;
  readonly navTitleColor: string;
  readonly navSelectedTitleColor: string;
  readonly appLogoColor: string;

  readonly isPublic: boolean;
  readonly isOnPlayStore: boolean;
  readonly isLive: boolean;
  readonly hasBeenReleased: boolean;
  readonly gitHubUrl?: string;
  readonly playStoreUrl?: string;
  readonly appStoreUrl?: string;
  readonly webUrl?: string;
}

/** Convierte un título en slug, igual que `ProjectItemData._slugify`. */
export function slugifyProjectTitle(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/_/g, '-')
    .replace(/-+/g, '-');
}
