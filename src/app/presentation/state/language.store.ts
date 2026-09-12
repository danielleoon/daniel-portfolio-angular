import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import {
  LanguageCode,
  SUPPORTED_LANGUAGES,
  TranslationKey,
} from '../../domain/entities';
import { LocalizationRepository } from '../../domain/repositories';
import { ChangeLanguageUseCase } from '../../domain/usecases';

/**
 * Estado de idioma para la vista.
 *
 * `translate()` lee la signal `language`, así que cualquier plantilla OnPush que
 * lo invoque se vuelve a renderizar sola al cambiar de idioma. Es el equivalente
 * al `Consumer<LanguageProvider>` del proyecto Flutter.
 */
@Injectable({ providedIn: 'root' })
export class LanguageStore {
  private readonly repository = inject(LocalizationRepository);
  private readonly changeLanguage = inject(ChangeLanguageUseCase);
  private readonly destroyRef = inject(DestroyRef);

  private readonly state = signal<LanguageCode>(this.repository.getLanguage());

  readonly language = this.state.asReadonly();
  readonly options = SUPPORTED_LANGUAGES;

  constructor() {
    const unsubscribe = this.repository.onLanguageChanged((language) =>
      this.state.set(language),
    );
    this.destroyRef.onDestroy(unsubscribe);
  }

  translate(key: TranslationKey): string {
    return this.repository.translate(key, this.state());
  }

  set(language: LanguageCode): void {
    this.changeLanguage.execute(language);
  }

  toggle(): void {
    this.changeLanguage.toggle();
  }
}
