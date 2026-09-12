import { Injectable, inject } from '@angular/core';
import { LanguageCode } from '../entities';
import { LocalizationRepository } from '../repositories';

@Injectable({ providedIn: 'root' })
export class ChangeLanguageUseCase {
  private readonly localization = inject(LocalizationRepository);

  execute(language: LanguageCode): void {
    this.localization.setLanguage(language);
  }

  toggle(): void {
    this.execute(this.localization.getLanguage() === 'es' ? 'en' : 'es');
  }
}
