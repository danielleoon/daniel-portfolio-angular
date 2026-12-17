import { LocalizedText, TranslationKey } from '../../../domain/entities';

const DEV_NAME = 'Daniel León';

/**
 * Textos de interfaz en español e inglés.
 *
 * El tipo `Record<TranslationKey, LocalizedText>` garantiza que no falte
 * ninguna clave declarada por el dominio.
 */
export const UI_TEXT: Record<TranslationKey, LocalizedText> = {
  // Navegación
  HOME: { en: 'Home', es: 'Inicio' },
  ABOUT: { en: 'About Me', es: 'Sobre mí' },
  WORKS: { en: 'Works', es: 'Trabajos' },
  EXPERIENCE: { en: 'Experience', es: 'Experiencia' },
  PRIVACY_POLICY: { en: 'Privacy Policy', es: 'Política de Privacidad' },
  PROJECT: { en: 'Project', es: 'Proyecto' },
  CONTACT: { en: 'Contact', es: 'Contacto' },
  DOWNLOAD: { en: 'Download CV', es: 'Descargar CV' },
  LANGUAGE_LABEL: { en: 'Language', es: 'Idioma' },

  // Home. El titular no menciona años de experiencia a propósito: son los
  // logos de las empresas los que hacen el trabajo de credibilidad.
  WELCOME: { en: "Hi, I'm Daniel", es: 'Hola, soy Daniel' },
  INTRODUCTION: {
    en: 'Software engineer. I take mobile and web applications from idea to production for',
    es: 'Ingeniero de software. Llevo aplicaciones móviles y web de la idea a producción para',
  },
  DESCRIPTION: {
    en: 'Bosch, Siemens, LeanCe and IENTC.',
    es: 'Bosch, Siemens, LeanCe e IENTC.',
  },
  DESCRIPTION2: {
    en: 'I work end to end: architecture, interface, backend and integration with the systems already running on the plant floor.',
    es: 'Trabajo de extremo a extremo: arquitectura, interfaz, backend e integración con los sistemas que ya operan en planta.',
  },
  SEE_MY_WORKS: { en: 'See my work', es: 'Ver mis proyectos' },
  SCROLL_DOWN: { en: 'Scroll Down', es: 'Desliza' },
  CRAFTED_WITH_LOVE: {
    en: 'Software that ships.',
    es: 'Software que está en producción.',
  },
  SELECTION: {
    en: 'A selection of projects I built that real teams use every day.',
    es: 'Una selección de proyectos que construí y que hoy usan equipos reales.',
  },
  THERES_MORE: { en: "There's more", es: 'Hay más' },
  VIEW_ALL_PROJECTS: { en: 'View all projects', es: 'Ver todos mis proyectos' },

  // Contacto
  GET_IN_TOUCH: { en: 'Get in Touch', es: 'Contáctame' },
  CONTACT_MSG: {
    en: 'If you have a project or a role in mind, write to me.',
    es: 'Si tienes un proyecto o una vacante en mente, escríbeme.',
  },
  YOUR_NAME: { en: 'Your Name', es: 'Nombre' },
  NAME_ERROR_MSG: {
    en: '* Please enter your name',
    es: '* Por favor ingrese su nombre',
  },
  EMAIL_ERROR_MSG: {
    en: '* Please enter a valid email',
    es: '* Por favor ingrese un correo válido',
  },
  SUBJECT: { en: 'Subject', es: 'Asunto' },
  SUBJECT_ERROR_MSG: {
    en: '* Please tell me what this message is about',
    es: '* Por favor ingrese el asunto del mensaje',
  },
  MESSAGE: { en: 'Message', es: 'Mensaje' },
  MESSAGE_ERROR_MSG: {
    en: '* Please enter something to send this form',
    es: '* Por favor ingrese un mensaje',
  },
  SEND_MESSAGE: { en: 'Send Message', es: 'Enviar Mensaje' },

  // Footer. El año lo pone el componente para que no envejezca solo.
  COPYRIGHT: {
    en: `Built by ${DEV_NAME}`,
    es: `Desarrollado por ${DEV_NAME}`,
  },
  BUILT_WITH: { en: 'Built with Angular', es: 'Desarrollado con Angular' },
  WORK_TOGETHER: { en: 'Get in Touch', es: 'Ponte en contacto conmigo' },
  AVAILABLE_FOR_FREELANCE: {
    en: 'Open to new opportunities',
    es: 'Abierto a nuevas oportunidades',
  },
  SAY_HELLO: { en: 'Say Hello', es: 'Contacto' },

  // Sobre mí
  ABOUT_DEV_CATCH_LINE_1: {
    en: 'I build software that runs',
    es: 'Construyo software que sostiene',
  },
  ABOUT_DEV_CATCH_LINE_2: {
    en: 'industrial plant operations and digital products.',
    es: 'la operación de plantas industriales y productos digitales.',
  },
  ABOUT_DEV_CATCH_LINE_4: {
    en: 'From the first sketch in Figma',
    es: 'Del primer trazo en Figma',
  },
  ABOUT_DEV_CATCH_LINE_5: {
    en: 'to the production release.',
    es: 'al despliegue en producción.',
  },
  ABOUT_DEV_STORY: { en: 'Story', es: 'Historia' },
  ABOUT_DEV_STORY_TITLE: { en: 'A bit about me.', es: 'Un poco sobre mí.' },
  ABOUT_DEV_STORY_CONTENT_1: {
    en: 'I am an embedded systems and full-stack software engineer from Universidad Mondragón México. I build mobile and web applications end to end: I define the architecture, develop the interface and the backend, and make sure everything integrates with the systems already in place.',
    es: 'Soy ingeniero en sistemas embebidos y software full stack por la Universidad Mondragón México. Construyo aplicaciones móviles y web de extremo a extremo: defino la arquitectura, desarrollo la interfaz y el backend, y me encargo de que todo se integre con los sistemas que ya existen.',
  },
  ABOUT_DEV_STORY_CONTENT_2: {
    en: 'I joined IENTC in 2025 as a mobile developer and in October 2026 I was promoted to project coordinator at Lulunet, the IENTC subsidiary that brings home internet to houses, buildings and new developments across Mexico. I lead a team of 4, manage projects and requirements, keep coding in Angular and Flutter, and design the new flows that make the operation run better.',
    es: 'Entré a IENTC en 2025 como desarrollador móvil y en octubre de 2026 me ascendieron a coordinador de proyectos en Lulunet, la subsidiaria de IENTC que lleva internet residencial a casas, edificios y desarrollos en construcción en toda la República. Dirijo un equipo de 4 personas, gestiono proyectos y requerimientos, sigo programando en Angular y Flutter, y diseño los nuevos flujos que hacen que la operación funcione mejor.',
  },
  ABOUT_DEV_STORY_CONTENT_2B: {
    en: 'Before that I worked with teams at Bosch, Siemens and LeanCe Logistics, in industrial environments where software has to work on the floor: intermittent connectivity, shared devices and users who cannot stop the line to file a ticket.',
    es: 'Antes trabajé con equipos de Bosch, Siemens y LeanCe Logistics, en entornos industriales donde el software tiene que funcionar en piso: conectividad intermitente, dispositivos compartidos y usuarios que no pueden detener la línea para levantar un ticket.',
  },
  ABOUT_DEV_STORY_CONTENT_3: {
    en: 'What interests me is the detail nobody notices: the flow that prevents a data-entry error, the screen that loads in under a second, the process that stops being done on paper. That is where an app stops being a demo and starts being used.',
    es: 'Me interesa el detalle que no se ve: el flujo que evita un error de captura, la pantalla que carga en menos de un segundo, el proceso que deja de hacerse en papel. Ahí es donde una aplicación deja de ser una demo y empieza a usarse.',
  },
  ABOUT_DEV_TECHNOLOGY: { en: 'Technology', es: 'Tecnología' },
  ABOUT_DEV_TECHNOLOGY_TITLE: { en: 'What I use.', es: 'Lo que uso.' },
  ABOUT_DEV_TECHNOLOGY_CONTENT: {
    en: 'These are the tools I actually work with, grouped by where I use them rather than by how many I can name.',
    es: 'Estas son las herramientas con las que realmente trabajo, agrupadas por dónde las uso y no por cuántas puedo enumerar.',
  },
  MOBILE_TECH: { en: 'Mobile', es: 'Móvil' },
  OTHER_TECH: { en: 'Web, backend and data', es: 'Web, backend y datos' },
  ABOUT_DEV_CONTACT: { en: 'Contact', es: 'Contacto' },
  ABOUT_DEV_CONTACT_SOCIAL: { en: 'Where to find me.', es: 'Dónde encontrarme.' },
  ABOUT_DEV_CONTACT_EMAIL: { en: 'Email', es: 'Correo Electrónico' },
  FAMOUS_QUOTE: {
    en: '“I have no special talents. I am only passionately curious.”',
    es: '“No tengo talentos especiales. Solo soy apasionadamente curioso.”',
  },
  FAMOUS_QUOTE_AUTHOR: { en: 'Albert Einstein', es: 'Albert Einstein' },

  // Trabajos y detalle de proyecto
  VIEW_PROJECT: { en: 'View Project', es: 'Ver Proyecto' },
  ABOUT_PROJECT: { en: 'About Project', es: 'Acerca del Proyecto' },
  THE_PROBLEM: { en: 'The problem', es: 'El problema' },
  THE_RESULT: { en: 'The result', es: 'El resultado' },
  THE_ARCHITECTURE: { en: 'Architecture', es: 'Arquitectura' },
  TECHNICAL_DECISIONS: { en: 'Technical decisions', es: 'Decisiones técnicas' },
  PLATFORM: { en: 'Platform', es: 'Plataforma' },
  CATEGORY: { en: 'Category', es: 'Categoría' },
  AUTHOR: { en: 'Author', es: 'Autor' },
  DESIGNER: { en: 'Designer', es: 'Diseñador' },
  TECHNOLOGY_USED: { en: 'Technology Used', es: 'Tecnología Utilizada' },
  SOURCE_CODE: { en: 'Source Code', es: 'Código Fuente' },
  VISIT_SITE: { en: 'Visit site', es: 'Ir a sitio web' },
  NEXT_PROJECT: { en: 'Next Project', es: 'Próximo Proyecto' },

  // Varios
  EMAIL: { en: 'Email', es: 'Correo' },
  LINKED_IN: { en: 'LinkedIn', es: 'LinkedIn' },
  GITHUB: { en: 'Github', es: 'Github' },
  DEV_NAME: { en: DEV_NAME, es: DEV_NAME },
};

/** Datos de contacto que no dependen del idioma. */
export const ContactInfo = {
  email: 'daniel.leon07@hotmail.com',
  githubUrl: 'https://github.com/danielleoon',
  linkedInUrl:
    'https://www.linkedin.com/in/jos%C3%A9-daniel-le%C3%B3n-s%C3%A1nchez-880a00136/',
} as const;
