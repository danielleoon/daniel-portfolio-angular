import { Injectable, inject } from '@angular/core';
import { LanguageCode, Project } from '../entities';
import { ProjectRepository } from '../repositories';

/** Catálogo completo de proyectos (página de Trabajos). */
@Injectable({ providedIn: 'root' })
export class GetAllProjectsUseCase {
  private readonly projects = inject(ProjectRepository);

  execute(language: LanguageCode): readonly Project[] {
    return this.projects.getAll(language);
  }
}
