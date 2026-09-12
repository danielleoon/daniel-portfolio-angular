import { Injectable, inject } from '@angular/core';
import { LanguageCode, TechnologyGroup } from '../entities';
import { ProfileRepository } from '../repositories';

/** Stacks mostrados en la sección "Lo que uso" de Sobre mí. */
@Injectable({ providedIn: 'root' })
export class GetTechnologiesUseCase {
  private readonly profile = inject(ProfileRepository);

  execute(language: LanguageCode): readonly TechnologyGroup[] {
    return this.profile.getTechnologyGroups(language);
  }
}
