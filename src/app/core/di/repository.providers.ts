import { Provider } from '@angular/core';
import {
  ContactRepository,
  FileDownloaderRepository,
  LocalizationRepository,
  ProfileRepository,
  ProjectRepository,
} from '../../domain/repositories';
import { ContactApiDataSource } from '../../data/datasources/remote/contact-api.datasource';
import { ContactRepositoryImpl } from '../../data/repositories/contact.repository.impl';
import { FileDownloaderRepositoryImpl } from '../../data/repositories/file-downloader.repository.impl';
import { LocalizationRepositoryImpl } from '../../data/repositories/localization.repository.impl';
import { ProfileRepositoryImpl } from '../../data/repositories/profile.repository.impl';
import { ProjectRepositoryImpl } from '../../data/repositories/project.repository.impl';

/**
 * Único punto donde el dominio se ata a la capa de datos. Cambiar una fuente
 * (por ejemplo, servir los proyectos desde una API) solo toca este archivo.
 */
export const REPOSITORY_PROVIDERS: Provider[] = [
  ContactApiDataSource,
  { provide: LocalizationRepository, useClass: LocalizationRepositoryImpl },
  { provide: ProjectRepository, useClass: ProjectRepositoryImpl },
  { provide: ProfileRepository, useClass: ProfileRepositoryImpl },
  { provide: ContactRepository, useClass: ContactRepositoryImpl },
  { provide: FileDownloaderRepository, useClass: FileDownloaderRepositoryImpl },
];
