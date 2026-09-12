import { Injectable } from '@angular/core';
import {
  DEFAULT_LANGUAGE,
  LanguageCode,
  TranslationKey,
} from '../../domain/entities';
import { LocalizationRepository } from '../../domain/repositories';
import { UI_TEXT } from '../datasources/local/ui-text.datasource';

const STORAGE_KEY = 'portfolio.language';

/**
 * Implementación en memoria con persistencia en `localStorage`, para que el
 * idioma elegido sobreviva a una recarga (el original lo perdía).
 */
@Injectable()
export class LocalizationRepositoryImpl extends LocalizationRepository {
  private language: LanguageCode = this.restore();
  private readonly listeners = new Set<(language: LanguageCode) => void>();

  getLanguage(): LanguageCode {
    return this.language;
  }

  setLanguage(language: LanguageCode): void {
    if (this.language === language) {
      return;
    }

    this.language = language;
    this.persist(language);
    this.listeners.forEach((listener) => listener(language));
  }

  translate(key: TranslationKey, language: LanguageCode = this.language): string {
    return UI_TEXT[key][language];
  }

  onLanguageChanged(listener: (language: LanguageCode) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private restore(): LanguageCode {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored === 'en' || stored === 'es' ? stored : DEFAULT_LANGUAGE;
    } catch {
      return DEFAULT_LANGUAGE;
    }
  }

  private persist(language: LanguageCode): void {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Modo privado o storage bloqueado: el idioma sigue funcionando en memoria.
    }
  }
}
