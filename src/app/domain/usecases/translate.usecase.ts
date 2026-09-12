import { Injectable, inject } from '@angular/core';
import { LanguageCode, TranslationKey } from '../entities';
import { LocalizationRepository } from '../repositories';

@Injectable({ providedIn: 'root' })
export class TranslateUseCase {
  private readonly localization = inject(LocalizationRepository);

  execute(key: TranslationKey, language?: LanguageCode): string {
    return this.localization.translate(key, language);
  }
}
