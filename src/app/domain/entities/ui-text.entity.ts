/**
 * Contrato de textos de interfaz del portafolio.
 *
 * El dominio declara QUÉ textos existen; la capa de datos provee los valores
 * en español e inglés (`Record<TranslationKey, LocalizedText>`), de modo que
 * al agregar una clave aquí el compilador obliga a traducirla.
 */
export const UI_TEXT_KEYS = [
  // Generales / navegación
  'APP_NAME',
  'HOME',
  'ABOUT',
  'WORKS',
  'EXPERIENCE',
  'PRIVACY_POLICY',
  'PROJECT',
  'SERVICES',
  'CONTACT',
  'PHONE_NUMBER',
  'DOWNLOAD',
  'CERTIFICATIONS',
  'LANGUAGE_LABEL',

  // Home
  'VIEW',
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
  'YOUR_EMAIL',
  'EMAIL_ERROR_MSG',
  'SUBJECT',
  'SUBJECT_ERROR_MSG',
  'MESSAGE',
  'MESSAGE_ERROR_MSG',
  'SEND_MESSAGE',
  'EMAIL_RESPONSE',
  'EMAIL_FAILED_RESPONSE',
  'NAME_HINT_TEXT',
  'PHONE_HINT_TEXT',
  'EMAIL_HINT_TEXT',
  'MESSAGE_HINT_TEXT',

  // Footer
  'COPYRIGHT',
  'DESIGNED_BY',
  'BUILT_WITH',
  'WORK_TOGETHER',
  'AVAILABLE_FOR_FREELANCE',
  'SAY_HELLO',

  // Sobre mí
  'ABOUT_DEV_CATCH_LINE',
  'ABOUT_DEV_CATCH_LINE_1',
  'ABOUT_DEV_CATCH_LINE_2',
  'ABOUT_DEV_CATCH_LINE_4',
  'ABOUT_DEV_CATCH_LINE_5',
  'ABOUT_DEV_STORY',
  'ABOUT_DEV_STORY_TITLE',
  'ABOUT_DEV_STORY_CONTENT_1',
  'ABOUT_DEV_STORY_CONTENT_2',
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
  'MY_WORKS',
  'NOTE_WORTHY_PROJECTS',
  'NOTE_WORTHY_PROJECTS_DESC',
  'ABOUT_PROJECT',
  'PLATFORM',
  'CATEGORY',
  'AUTHOR',
  'DESIGNER',
  'TECHNOLOGY_USED',
  'LAUNCH_APP',
  'SOURCE_CODE',
  'NEXT_PROJECT',

  // Redes y varios
  'CONNECT',
  'EMAIL',
  'LINKED_IN',
  'TWITTER',
  'INSTAGRAM',
  'TELEGRAM',
  'GITHUB',
  'DEV_NAME',
  'PUNCH_LINE',
  'SPECIALITY',
  'DESIGNED_IN',
  'BUILT_BY',
] as const;

export type TranslationKey = (typeof UI_TEXT_KEYS)[number];
