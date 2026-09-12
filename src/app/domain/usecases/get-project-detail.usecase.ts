import { Injectable, inject } from '@angular/core';
import { LanguageCode, Project } from '../entities';
import { ProjectRepository } from '../repositories';

export interface ProjectDetail {
  readonly project: Project;
  readonly index: number;
  readonly nextProject?: Project;
}

/**
 * Resuelve un proyecto por slug junto con el siguiente de la lista, que es lo
 * que necesita la sección "Próximo Proyecto" del detalle.
 */
@Injectable({ providedIn: 'root' })
export class GetProjectDetailUseCase {
  private readonly projects = inject(ProjectRepository);

  execute(routeId: string, language: LanguageCode): ProjectDetail | undefined {
    const all = this.projects.getAll(language);
    const index = all.findIndex((project) => project.routeId === routeId);
    if (index === -1) {
      return undefined;
    }

    return {
      project: all[index],
      index,
      nextProject: all[index + 1],
    };
  }
}
