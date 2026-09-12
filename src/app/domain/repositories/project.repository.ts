import { LanguageCode, Project } from '../entities';

/** Puerto de acceso al catálogo de proyectos, ya localizado. */
export abstract class ProjectRepository {
  abstract getAll(language: LanguageCode): readonly Project[];
  /** Subconjunto destacado que se muestra en la Home. */
  abstract getRecentWorks(language: LanguageCode): readonly Project[];
  abstract findByRouteId(routeId: string, language: LanguageCode): Project | undefined;
}
