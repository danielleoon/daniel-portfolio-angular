import { Injectable, inject } from '@angular/core';
import { LanguageCode, Project } from '../entities';
import { ProjectRepository } from '../repositories';

/** Proyectos destacados que se listan en la Home. */
@Injectable({ providedIn: 'root' })
export class GetRecentWorksUseCase {
  private readonly projects = inject(ProjectRepository);

  execute(language: LanguageCode): readonly Project[] {
    return this.projects.getRecentWorks(language);
  }
}
