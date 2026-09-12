import { LocalizedText, TranslationKey } from '../../../domain/entities';

const DEV_NAME = 'Daniel León';

/**
 * Textos de interfaz en español e inglés. Portado 1:1 desde `StringConst`.
 * El tipo `Record<TranslationKey, LocalizedText>` garantiza que no falte ninguna
 * clave declarada por el dominio.
 */
export const UI_TEXT: Record<TranslationKey, LocalizedText> = {
  // Generales / navegación
  APP_NAME: { en: 'Daniel Leon Portfolio', es: 'Portafolio de Daniel León' },
  HOME: { en: 'Home', es: 'Inicio' },
  ABOUT: { en: 'About Me', es: 'Sobre mí' },
  WORKS: { en: 'Works', es: 'Trabajos' },
  EXPERIENCE: { en: 'Experience', es: 'Experiencia' },
  PRIVACY_POLICY: { en: 'Privacy Policy', es: 'Política de Privacidad' },
  PROJECT: { en: 'Project', es: 'Proyecto' },
  SERVICES: { en: 'Services', es: 'Servicios' },
  CONTACT: { en: 'Contact', es: 'Contacto' },
  PHONE_NUMBER: { en: 'Phone Number', es: 'Número de Teléfono' },
  DOWNLOAD: { en: 'Download CV', es: 'Descarga CV' },
  CERTIFICATIONS: { en: 'Certifications', es: 'Certificaciones' },
  LANGUAGE_LABEL: { en: 'Language', es: 'Idioma' },

  // Home
  VIEW: { en: 'View', es: 'Ver' },
  WELCOME: { en: "Hello, I'm Daniel", es: 'Hola, soy Daniel' },
  INTRODUCTION: {
    en: 'Engineer with more than 3 years of experience in companies like:',
    es: 'Ingeniero con más de 3 años de experiencia en empresas como:',
  },
  DESCRIPTION: {
    en: 'Bosch, Siemens, LeanCe and IENTC',
    es: 'Bosch, Siemens, LeanCe e IENTC',
  },
  DESCRIPTION2: {
    en: 'Specialized in creating mobile and web applications to ensure continuous improvement in daily processes.',
    es: 'Especializado en la creación de aplicaciones móviles y web para garantizar una mejora constante en los procesos diarios.',
  },
  SEE_MY_WORKS: { en: 'See My Works', es: 'Ve mis trabajos' },
  SCROLL_DOWN: { en: 'Scroll Down', es: 'Desliza' },
  CRAFTED_WITH_LOVE: {
    en: 'Crafted with love and dedication.',
    es: 'Hecho con amor y dedicación.',
  },
  SELECTION: {
    en: 'Here is a selection of my most important works.',
    es: 'Aquí hay una selección de mis trabajos más importantes.',
  },
  THERES_MORE: { en: "There's more", es: 'Hay más' },
  VIEW_ALL_PROJECTS: {
    en: 'View All Projects',
    es: 'Ver todos mis proyectos',
  },

  // Contacto
  GET_IN_TOUCH: { en: 'Get in Touch', es: 'Contáctame' },
  CONTACT_MSG: {
    en: 'Contact me for job offers or inquiries.',
    es: 'Contáctame para ofertas laborales o consultas.',
  },
  YOUR_NAME: { en: 'Your Name', es: 'Nombre' },
  NAME_ERROR_MSG: {
    en: '* Please enter your name',
    es: '* Por favor ingrese su nombre',
  },
  YOUR_EMAIL: { en: 'Your Email', es: 'Correo Electrónico' },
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
  EMAIL_RESPONSE: {
    en: 'Thanks for reaching out to me! I will get back to you ASAP.',
    es: '¡Gracias por contactarme! Te responderé lo antes posible.',
  },
  EMAIL_FAILED_RESPONSE: {
    en: 'Something went wrong. Please send me an email manually.',
    es: 'Algo salió mal. Por favor, envíame un correo manualmente.',
  },
  NAME_HINT_TEXT: { en: 'Name', es: 'Nombre' },
  PHONE_HINT_TEXT: { en: 'Phone (Optional)', es: 'Teléfono (Opcional)' },
  EMAIL_HINT_TEXT: { en: 'Email', es: 'Correo' },
  MESSAGE_HINT_TEXT: { en: 'Message', es: 'Mensaje' },

  // Footer
  COPYRIGHT: {
    en: `© 2024 Built by ${DEV_NAME},`,
    es: `© 2024 Desarrollado por ${DEV_NAME},`,
  },
  DESIGNED_BY: { en: 'Designed by Julius G.', es: 'Diseñado por Julius G.' },
  BUILT_WITH: { en: 'Built with Angular', es: 'Desarrollado con Angular' },
  WORK_TOGETHER: { en: 'Get in Touch', es: 'Ponte en contacto conmigo' },
  AVAILABLE_FOR_FREELANCE: {
    en: 'Available to hear you',
    es: 'Disponible para escucharte',
  },
  SAY_HELLO: { en: 'Say Hello', es: 'Contacto' },

  // Sobre mí
  ABOUT_DEV_CATCH_LINE: {
    en: 'I am a passionate front-end developer and UI/UX designer with a keen eye for detail.',
    es: 'Soy un desarrollador front-end y diseñador UI/UX apasionado, con un gran ojo para los detalles.',
  },
  ABOUT_DEV_CATCH_LINE_1: {
    en: 'I specialize in building ',
    es: 'Me especializo en construir ',
  },
  ABOUT_DEV_CATCH_LINE_2: {
    en: 'high-quality mobile and web applications.',
    es: 'aplicaciones móviles y web de alta calidad.',
  },
  ABOUT_DEV_CATCH_LINE_4: {
    en: 'I also have a great',
    es: 'También tengo una gran',
  },
  ABOUT_DEV_CATCH_LINE_5: {
    en: 'passion for details.',
    es: 'pasión por los detalles.',
  },
  ABOUT_DEV_STORY: { en: 'Story', es: 'Historia' },
  ABOUT_DEV_STORY_TITLE: { en: 'A bit about me.', es: 'Un poco sobre mí.' },
  ABOUT_DEV_STORY_CONTENT_1: {
    en: 'I am an embedded systems and full-stack software engineer from Universidad Mondragón México with a strong passion for building high-quality solutions and applications. I have broad experience building front-end (mobile and web) and backend applications.',
    es: 'Soy un ingeniero en sistemas embebidos y software full stack graduado de la Universidad Mondragón México con gran pasión por construir soluciones y aplicaciones de alta calidad. Tengo amplia experiencia construyendo aplicaciones front-end (móviles y web) y de backend.',
  },
  ABOUT_DEV_STORY_CONTENT_2: {
    en: 'I have experience working in international companies, which has allowed me to develop strong technical skills and excellent interpersonal skills to collaborate with teams and clients worldwide.',
    es: 'Tengo experiencia trabajando en empresas de talla internacional, lo cual me ha permitido desarrollar sólidas habilidades técnicas y excelentes habilidades interpersonales para colaborar con equipos y clientes de todo el mundo.',
  },
  ABOUT_DEV_STORY_CONTENT_3: {
    en: 'I am very good at finding solutions to problems and have a keen eye for detail. I enjoy building fun/useful projects in my free time. I am a lover of all forms of art and music.',
    es: 'Soy muy bueno encontrando soluciones a problemas y tengo un gran ojo para los detalles. Disfruto construyendo proyectos divertidos/útiles en mi tiempo libre. Soy amante de todas las formas de arte y música.',
  },
  ABOUT_DEV_TECHNOLOGY: { en: 'Technology', es: 'Tecnología' },
  ABOUT_DEV_TECHNOLOGY_TITLE: { en: 'What I Use.', es: 'Lo que uso.' },
  ABOUT_DEV_TECHNOLOGY_CONTENT: {
    en: "I use a variety of tools to facilitate my creative process in bringing ideas to life. Below are the tools and technologies I've used over the years.",
    es: 'Utilizo una variedad de herramientas para facilitar mi proceso creativo al dar vida a las ideas. A continuación se enumeran las herramientas y tecnologías que he utilizado a lo largo de los años.',
  },
  MOBILE_TECH: { en: 'Mobile Technologies', es: 'Tecnologías Móviles' },
  OTHER_TECH: {
    en: 'Web / Cloud / Design Technologies',
    es: 'Tecnologías Web / Nube / Diseño',
  },
  ABOUT_DEV_CONTACT: { en: 'Contact', es: 'Contacto' },
  ABOUT_DEV_CONTACT_SOCIAL: { en: 'Social Networks', es: 'Redes Sociales.' },
  ABOUT_DEV_CONTACT_EMAIL: { en: 'Email', es: 'Correo Electrónico' },
  FAMOUS_QUOTE: {
    en: '“I have no special talents. I am only passionately curious.”',
    es: '“No tengo talentos especiales. Solo soy apasionadamente curioso.”',
  },
  FAMOUS_QUOTE_AUTHOR: { en: 'Albert Einstein', es: 'Albert Einstein' },

  // Trabajos y detalle de proyecto
  VIEW_PROJECT: { en: 'View Project', es: 'Ver Proyecto' },
  MY_WORKS: { en: 'My Works.', es: 'Mis Trabajos.' },
  NOTE_WORTHY_PROJECTS: {
    en: 'Other Noteworthy Projects.',
    es: 'Otros Proyectos Destacados.',
  },
  NOTE_WORTHY_PROJECTS_DESC: {
    en: 'Here are a few projects worth mentioning.',
    es: 'Aquí hay algunos proyectos que vale la pena mencionar.',
  },
  ABOUT_PROJECT: { en: 'About Project', es: 'Acerca del Proyecto' },
  PLATFORM: { en: 'Platform', es: 'Plataforma' },
  CATEGORY: { en: 'Category', es: 'Categoría' },
  AUTHOR: { en: 'Author', es: 'Autor' },
  DESIGNER: { en: 'Designer', es: 'Diseñador' },
  TECHNOLOGY_USED: { en: 'Technology Used', es: 'Tecnología Utilizada' },
  LAUNCH_APP: { en: 'Launch App', es: 'Lanzar Aplicación' },
  SOURCE_CODE: { en: 'Source Code', es: 'Código Fuente' },
  NEXT_PROJECT: { en: 'Next Project', es: 'Próximo Proyecto' },

  // Redes y varios
  CONNECT: { en: 'Follow Us', es: 'Síguenos' },
  EMAIL: { en: 'Email', es: 'Correo' },
  LINKED_IN: { en: 'LinkedIn', es: 'LinkedIn' },
  TWITTER: { en: 'Twitter', es: 'Twitter' },
  INSTAGRAM: { en: 'Instagram', es: 'Instagram' },
  TELEGRAM: { en: 'Telegram', es: 'Telegram' },
  GITHUB: { en: 'Github', es: 'Github' },
  DEV_NAME: { en: DEV_NAME, es: DEV_NAME },
  PUNCH_LINE: {
    en: 'I Build Things with Flutter',
    es: 'Construyo cosas con Flutter',
  },
  SPECIALITY: { en: 'FLUTTER DEVELOPER', es: 'DESARROLLADOR FLUTTER' },
  DESIGNED_IN: { en: 'Made in Mexico with ', es: 'Hecho en México con ' },
  BUILT_BY: {
    en: `Built by ${DEV_NAME}`,
    es: `Desarrollado por ${DEV_NAME}`,
  },
};

/** Datos de contacto que no dependen del idioma. */
export const ContactInfo = {
  email: 'daniel.leon07@hotmail.com',
  githubUrl: 'https://github.com/danielleoon',
  linkedInUrl:
    'https://www.linkedin.com/in/jos%C3%A9-daniel-le%C3%B3n-s%C3%A1nchez-880a00136/',
  designLink:
    'https://www.behance.net/gallery/63574251/Personal-Portfolio-Website-Design',
} as const;
