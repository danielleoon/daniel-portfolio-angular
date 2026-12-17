/**
 * Contrato de textos de interfaz del portafolio.
 *
 * El dominio declara QUÉ textos existen; la capa de datos provee los valores
 * en español e inglés (`Record<TranslationKey, LocalizedText>`), de modo que
 * al agregar una clave aquí el compilador obliga a traducirla.
 */
export const UI_TEXT_KEYS = [
  // Navegación
  'HOME',
  'ABOUT',
  'WORKS',
  'EXPERIENCE',
  'PRIVACY_POLICY',
  'PROJECT',
  'CONTACT',
  'DOWNLOAD',
  'LANGUAGE_LABEL',

  // Home
  'WELCOME',
  'INTRODUCTION',
  'DESCRIPTION',
  'DESCRIPTION2',
  'SEE_MY_WORKS',
  'SCROLL_DOWN',
  'CRAFTED_WITH_LOVE',
  'SELECTION',
  'THERES_MORE',
  'VIEW_ALL_PROJECTS',

  // Contacto
  'GET_IN_TOUCH',
  'CONTACT_MSG',
  'YOUR_NAME',
  'NAME_ERROR_MSG',
  'EMAIL_ERROR_MSG',
  'SUBJECT',
  'SUBJECT_ERROR_MSG',
  'MESSAGE',
  'MESSAGE_ERROR_MSG',
  'SEND_MESSAGE',

  // Footer
  'COPYRIGHT',
  'BUILT_WITH',
  'WORK_TOGETHER',
  'AVAILABLE_FOR_FREELANCE',
  'SAY_HELLO',

  // Sobre mí
  'ABOUT_DEV_CATCH_LINE_1',
  'ABOUT_DEV_CATCH_LINE_2',
  'ABOUT_DEV_CATCH_LINE_4',
  'ABOUT_DEV_CATCH_LINE_5',
  'ABOUT_DEV_STORY',
  'ABOUT_DEV_STORY_TITLE',
  'ABOUT_DEV_STORY_CONTENT_1',
  'ABOUT_DEV_STORY_CONTENT_2',
  'ABOUT_DEV_STORY_CONTENT_2B',
  'ABOUT_DEV_STORY_CONTENT_3',
  'ABOUT_DEV_TECHNOLOGY',
  'ABOUT_DEV_TECHNOLOGY_TITLE',
  'ABOUT_DEV_TECHNOLOGY_CONTENT',
  'MOBILE_TECH',
  'OTHER_TECH',
  'ABOUT_DEV_CONTACT',
  'ABOUT_DEV_CONTACT_SOCIAL',
  'ABOUT_DEV_CONTACT_EMAIL',
  'FAMOUS_QUOTE',
  'FAMOUS_QUOTE_AUTHOR',

  // Trabajos y detalle de proyecto
  'VIEW_PROJECT',
  'ABOUT_PROJECT',
  'THE_PROBLEM',
  'THE_RESULT',
  'THE_ARCHITECTURE',
  'TECHNICAL_DECISIONS',
  'PLATFORM',
  'CATEGORY',
  'AUTHOR',
  'DESIGNER',
  'TECHNOLOGY_USED',
  'SOURCE_CODE',
  'VISIT_SITE',
  'NEXT_PROJECT',

  // Varios
  'EMAIL',
  'LINKED_IN',
  'GITHUB',
  'DEV_NAME',
] as const;

export type TranslationKey = (typeof UI_TEXT_KEYS)[number];
