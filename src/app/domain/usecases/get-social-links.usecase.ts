import { Injectable, inject } from '@angular/core';
import { LanguageCode, SocialLink } from '../entities';
import { ProfileRepository } from '../repositories';

@Injectable({ providedIn: 'root' })
export class GetSocialLinksUseCase {
  private readonly profile = inject(ProfileRepository);

  execute(language: LanguageCode): readonly SocialLink[] {
    return this.profile.getSocialLinks(language);
  }
}
