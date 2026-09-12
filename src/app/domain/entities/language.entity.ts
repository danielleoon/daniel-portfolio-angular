/** Idiomas soportados por el portafolio. Espejo de `LanguageProvider` en Flutter. */
export type LanguageCode = 'es' | 'en';

export const DEFAULT_LANGUAGE: LanguageCode = 'es';

export const SUPPORTED_LANGUAGES: ReadonlyArray<{
  code: LanguageCode;
  label: string;
}> = [
  { code: 'es', label: 'Español' },
  { code: 'en', label: 'English' },
];

/** Texto que existe en los dos idiomas. Equivale a `_localizedValue(en:, es:)`. */
export interface LocalizedText {
  readonly en: string;
  readonly es: string;
}
