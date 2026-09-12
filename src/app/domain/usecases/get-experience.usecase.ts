import { Injectable, inject } from '@angular/core';
import { Experience, LanguageCode } from '../entities';
import { ProfileRepository } from '../repositories';

@Injectable({ providedIn: 'root' })
export class GetExperienceUseCase {
  private readonly profile = inject(ProfileRepository);

  execute(language: LanguageCode): readonly Experience[] {
    return this.profile.getExperience(language);
  }
}
