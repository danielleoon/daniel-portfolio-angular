import { Injectable, inject } from '@angular/core';
import { Certification, LanguageCode } from '../entities';
import { ProfileRepository } from '../repositories';

@Injectable({ providedIn: 'root' })
export class GetCertificationsUseCase {
  private readonly profile = inject(ProfileRepository);

  execute(language: LanguageCode): readonly Certification[] {
    return this.profile.getCertifications(language);
  }
}
