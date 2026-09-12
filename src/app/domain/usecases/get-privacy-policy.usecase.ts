import { Injectable, inject } from '@angular/core';
import { LanguageCode, LegalSection } from '../entities';
import { ProfileRepository } from '../repositories';

@Injectable({ providedIn: 'root' })
export class GetPrivacyPolicyUseCase {
  private readonly profile = inject(ProfileRepository);

  execute(language: LanguageCode): readonly LegalSection[] {
    return this.profile.getPrivacyPolicy(language);
  }
}
