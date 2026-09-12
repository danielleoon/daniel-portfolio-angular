import { Injectable } from '@angular/core';
import { LanguageCode, Project } from '../../domain/entities';
import { ProjectRepository } from '../../domain/repositories';
import { ProjectDataSource } from '../datasources/local/project.datasource';

@Injectable()
export class ProjectRepositoryImpl extends ProjectRepository {
  getAll(language: LanguageCode): readonly Project[] {
    return ProjectDataSource.all(language);
  }

  getRecentWorks(language: LanguageCode): readonly Project[] {
    return ProjectDataSource.recentWorks(language);
  }

  findByRouteId(routeId: string, language: LanguageCode): Project | undefined {
    return this.getAll(language).find((project) => project.routeId === routeId);
  }
}
