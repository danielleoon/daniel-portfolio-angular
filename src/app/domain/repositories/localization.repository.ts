import { LanguageCode, TranslationKey } from '../entities';

/**
 * Puerto de localización. Guarda el idioma activo y resuelve los textos de UI.
 * La implementación vive en la capa de datos.
 */
export abstract class LocalizationRepository {
  abstract getLanguage(): LanguageCode;
  abstract setLanguage(language: LanguageCode): void;
  abstract translate(key: TranslationKey, language?: LanguageCode): string;
  /** Devuelve una función para cancelar la suscripción. */
  abstract onLanguageChanged(listener: (language: LanguageCode) => void): () => void;
}
