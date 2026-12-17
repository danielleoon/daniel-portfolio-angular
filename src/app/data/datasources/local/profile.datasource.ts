import {
  AppRoute,
  Certification,
  Experience,
  LanguageCode,
  LocalizedText,
  LegalSection,
  NavItem,
  SocialLink,
} from '../../../domain/entities';
import { AssetPath, ResumeFileName, ResumeFileNameEs } from './asset-paths';
import { ContactInfo, UI_TEXT } from './ui-text.datasource';

function t(value: LocalizedText, language: LanguageCode): string {
  return value[language];
}

/** Entradas del menú. Certificaciones sigue oculta, igual que en el original. */
const MENU_SEEDS: ReadonlyArray<{ label: LocalizedText; route: string }> = [
  { label: UI_TEXT.HOME, route: AppRoute.home },
  { label: UI_TEXT.ABOUT, route: AppRoute.about },
  { label: UI_TEXT.WORKS, route: AppRoute.works },
  { label: UI_TEXT.EXPERIENCE, route: AppRoute.experience },
  { label: UI_TEXT.CONTACT, route: AppRoute.contact },
];

// Contenido tomado del CV. Se conservan las cifras verificables (2 días menos
// de proceso, 2 proyectos liderados, integración con SAP) porque son lo que
// distingue un logro de una tarea. Refac ya no figura aquí: según el CV es un
// proyecto propio, y vive en el catálogo de proyectos.
const EXPERIENCE_SEEDS: ReadonlyArray<{
  company: string;
  companyUrl?: string;
  position: LocalizedText;
  location: LocalizedText;
  duration: LocalizedText;
  roles: readonly LocalizedText[];
}> = [
  {
    company: 'Lulunet · IENTC Telecom',
    position: {
      en: 'Project Coordinator & Full-Stack Developer',
      es: 'Coordinador de Proyectos y Desarrollador Full Stack',
    },
    location: { en: 'Queretaro - Mexico', es: 'Querétaro - México' },
    duration: { en: 'October 2026 - Present', es: 'Octubre 2026 - Actualidad' },
    roles: [
      {
        en: 'Promoted from mobile developer. I coordinate the projects of Lulunet, the IENTC subsidiary that brings home internet to houses, apartment buildings and new developments across Mexico, and lead a team of 4.',
        es: 'Ascendido desde desarrollador móvil. Coordino los proyectos de Lulunet, la subsidiaria de IENTC que lleva internet residencial a casas, edificios y desarrollos en construcción en toda la República, y dirijo un equipo de 4 personas.',
      },
      {
        en: 'I act as project manager: I gather and prioritise requirements with the business, turn them into a plan, assign the work and own the delivery.',
        es: 'Soy el project manager: levanto y priorizo los requerimientos con el negocio, los convierto en un plan, reparto el trabajo y respondo por la entrega.',
      },
      {
        en: 'I am also a hands-on full-stack developer: Angular and Flutter on the frontend (Clean Architecture, BLoC) and a serverless backend on AWS (Lambda, S3) with MongoDB, from architecture through deployment.',
        es: 'Además desarrollo full stack: Angular y Flutter en el frontend (Clean Architecture, BLoC) y backend serverless en AWS (Lambda, S3) con MongoDB, de la arquitectura al despliegue.',
      },
      {
        en: 'I design new operating flows and drive continuous improvement across areas, so sales, installation and support run with less friction and more traceability.',
        es: 'Diseño nuevos flujos de operación e impulso la mejora continua entre áreas, para que venta, instalación y soporte funcionen con menos fricción y más trazabilidad.',
      },
    ],
  },
  {
    company: 'IENTC Telecom',
    position: { en: 'Mobile Developer (Flutter)', es: 'Desarrollador Móvil (Flutter)' },
    location: { en: 'Queretaro - Mexico', es: 'Querétaro - México' },
    duration: { en: 'February 2025 - October 2026', es: 'Febrero 2025 - Octubre 2026' },
    roles: [
      {
        en: 'I built and published Lulunet Ventas on Google Play: the app field reps use to check coverage, choose a plan and close an internet contract at the customer\'s door.',
        es: 'Construí y publiqué Lulunet Ventas en Google Play: la app con la que los vendedores en campo consultan cobertura, eligen plan y cierran un contrato de internet en la puerta del cliente.',
      },
      {
        en: 'I applied Clean Architecture and BLoC state management to the Flutter applications so they stay maintainable as the team grows.',
        es: 'Apliqué Clean Architecture y manejo de estado con BLoC en las aplicaciones Flutter para que sigan siendo mantenibles conforme crece el equipo.',
      },
      {
        en: 'I integrated the apps with AWS services (Lambda, S3) and MongoDB, plus maps and camera capture, and designed automation that improved service traceability.',
        es: 'Integré las apps con servicios de AWS (Lambda, S3) y MongoDB, además de mapas y captura con cámara, y diseñé automatizaciones que mejoraron la trazabilidad del servicio.',
      },
      {
        en: 'I translated business requirements into flows the sales and operations teams actually adopted.',
        es: 'Traduje requerimientos de negocio en flujos que los equipos de ventas y operación sí adoptaron.',
      },
    ],
  },
  {
    company: 'LeanCe Logistics',
    companyUrl: 'https://leance-logistics.com/',
    position: { en: 'Developer and IT Lead', es: 'Desarrollador y responsable de TI' },
    location: { en: 'Queretaro - Mexico', es: 'Querétaro - México' },
    duration: {
      en: 'March 2024 - February 2025',
      es: 'Marzo 2024 - Febrero 2025',
    },
    roles: [
      {
        en: 'I built the Flutter apps plant staff use to inventory assets on the floor. Both are published on Google Play.',
        es: 'Construí en Flutter las aplicaciones con las que el personal inventaría activos dentro de planta. Ambas están publicadas en Google Play.',
      },
      {
        en: 'I developed the web application for real-time order monitoring, replacing follow-up by phone and email.',
        es: 'Desarrollé la aplicación web de monitoreo de pedidos en tiempo real, sustituyendo el seguimiento por teléfono y correo.',
      },
      {
        en: 'I integrated IoT devices for real-time tracking and data collection on the plant floor.',
        es: 'Integré dispositivos IoT para rastreo y captura de datos en tiempo real dentro de planta.',
      },
      {
        en: 'I trained and supported the on-site staff who use these tools every day, and owned IT alongside development.',
        es: 'Capacité y di soporte al personal en sitio que usa estas herramientas a diario, además de ser responsable de TI.',
      },
    ],
  },
  {
    company: 'Siemens',
    companyUrl: 'https://www.siemens.com/',
    position: {
      en: 'Software Intern · Quality',
      es: 'Intern de software · Calidad',
    },
    location: { en: 'Queretaro - Mexico', es: 'Querétaro - México' },
    duration: {
      en: 'October 2023 - March 2024',
      es: 'Octubre 2023 - Marzo 2024',
    },
    roles: [
      {
        en: 'I automated the renewal and update of documents across the plant, saving man-hours on a process that until then was chased by hand.',
        es: 'Automaticé la renovación y actualización de documentos en toda la planta, ahorrando horas-hombre en un proceso que hasta entonces se perseguía a mano.',
      },
      {
        en: 'I designed the Power BI dashboards the quality team uses to monitor and analyse its processes.',
        es: 'Diseñé los tableros de Power BI con los que el equipo de calidad monitorea y analiza sus procesos.',
      },
      {
        en: 'I improved reporting accuracy by centralising data that lived in several disconnected sources.',
        es: 'Mejoré la exactitud de los reportes centralizando datos que vivían en varias fuentes desconectadas.',
      },
      {
        en: 'I supported quality audits by building the digital tools used to track them.',
        es: 'Di soporte a las auditorías de calidad construyendo las herramientas digitales con las que se rastrean.',
      },
    ],
  },
  {
    company: 'Bosch',
    companyUrl: 'https://www.bosch.com/',
    position: {
      en: 'Software Intern · ICO and BPS, Digitalisation',
      es: 'Intern de software · ICO y BPS, Digitalización',
    },
    location: { en: 'Queretaro - Mexico', es: 'Querétaro - México' },
    duration: {
      en: 'October 2022 - October 2023',
      es: 'Octubre 2022 - Octubre 2023',
    },
    roles: [
      {
        en: 'I led and built a real-time inventory system integrated with SAP (Flutter + PHP) that cut processing time by 2 days.',
        es: 'Lideré y construí un sistema de inventario en tiempo real integrado con SAP (Flutter + PHP) que redujo 2 días el tiempo de proceso.',
      },
      {
        en: 'I developed the certification control application, which made status visible across the plant and stopped information getting lost between areas.',
        es: 'Desarrollé la aplicación de control de certificaciones, que hizo visible el estatus en toda la planta y evitó que la información se perdiera entre áreas.',
      },
      {
        en: 'I implemented embedded RPA automation on Raspberry Pi (Linux) to take repetitive plant operations off people.',
        es: 'Implementé automatización RPA embebida sobre Raspberry Pi (Linux) para quitarle a las personas operaciones repetitivas de planta.',
      },
      {
        en: 'I ran cross-functional workshops in the Querétaro and Florence (USA) plants to find and remove bottlenecks.',
        es: 'Conduje talleres multidisciplinarios en las plantas de Querétaro y Florence (EE. UU.) para detectar y eliminar cuellos de botella.',
      },
    ],
  },
];

// Vacío a propósito. Las certificaciones que traía el portafolio (una maestría
// de Carnegie Mellon, una certificación de Google y tres de Udacity) venían de
// la plantilla en la que se basaba el sitio y no pertenecen a Daniel. Para
// reactivar la sección basta con añadir aquí las reales y volver a registrar la
// ruta /certifications.
const CERTIFICATION_SEEDS: ReadonlyArray<{
  title: LocalizedText;
  image: string;
  imageSize: number;
  url: string;
  awardedBy: string;
}> = [];

// Agrupadas por dónde se usan. La lista sale del CV; se omite la suite
// ofimática, que en un portafolio de ingeniería resta más de lo que suma.
const TECHNOLOGY_GROUPS: ReadonlyArray<{
  label: LocalizedText;
  items: readonly string[];
}> = [
  {
    label: { en: 'Mobile', es: 'Móvil' },
    items: ['Flutter', 'Dart', 'Android', 'iOS', 'Kotlin'],
  },
  {
    label: { en: 'Web and backend', es: 'Web y backend' },
    items: [
      'Angular',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'JavaScript',
      'Node.js',
      'Express',
      'PHP',
      'C#',
      'HTML 5',
      'CSS 3',
    ],
  },
  {
    label: { en: 'Data and infrastructure', es: 'Datos e infraestructura' },
    items: [
      'SQL',
      'MySQL',
      'MongoDB',
      'AWS Lambda',
      'AWS S3 / Spaces',
      'Firebase',
      'DigitalOcean',
      'Nginx',
      'PM2',
      'GitHub Actions',
      'Google Cloud',
      'Power BI',
    ],
  },
  {
    label: { en: 'Embedded systems', es: 'Sistemas embebidos' },
    items: [
      'Python',
      'Embedded C',
      'RTOS',
      'Raspberry Pi',
      'Embedded Linux',
      'IoT',
      'Microcontroladores',
      'PCB Design',
    ],
  },
  {
    label: { en: 'Architecture and practices', es: 'Arquitectura y prácticas' },
    items: [
      'Clean Architecture',
      'BLoC',
      'Angular Signals',
      'REST APIs',
      'Unit testing (Vitest)',
      'Git',
      'CI/CD',
      'Figma',
    ],
  },
  {
    label: { en: 'Leadership and delivery', es: 'Liderazgo y entrega' },
    items: [
      'Project Management',
      'Requirements Analysis',
      'Team Leadership',
      'Process Design',
      'Continuous Improvement',
      'Lean / BPS',
    ],
  },
];




// Política de privacidad del propio sitio.
//
// La anterior venía de la plantilla en la que se basaba el portafolio: hablaba
// de aplicaciones ajenas (Drop, FoodyBite, Roam) y daba el correo de otra
// persona. Esta describe lo que realmente hace este sitio.
const PRIVACY_SECTIONS: Record<LanguageCode, readonly LegalSection[]> = {
  es: [
    {
      title: 'Qué es este sitio',
      body: 'Este es el portafolio personal de José Daniel León Sánchez. Es un sitio estático: no tiene cuentas de usuario, no requiere registro y no hay ninguna base de datos detrás.',
    },
    {
      title: 'Datos que se recogen',
      body: 'Ninguno. El sitio no usa cookies, no incluye analítica ni píxeles de seguimiento, y no comparte información con terceros. Tampoco se registra tu navegación.',
    },
    {
      title: 'Formulario de contacto',
      body: 'El formulario no envía nada a ningún servidor. Al pulsar "Enviar mensaje" se abre tu propio cliente de correo con el texto ya redactado, y eres tú quien decide si lo envía. Si lo haces, recibo ese correo con los datos que hayas escrito y los uso únicamente para responderte.',
    },
    {
      title: 'Alojamiento',
      body: 'El sitio se publica en GitHub Pages. Como cualquier servidor web, GitHub puede registrar peticiones (dirección IP, navegador) según sus propias políticas, sobre las que no tengo control.',
    },
    {
      title: 'Enlaces externos',
      body: 'Hay enlaces a GitHub, LinkedIn, Google Play y App Store. Al seguirlos sales de este sitio y aplican las políticas de privacidad de cada uno.',
    },
    {
      title: 'Contacto',
      body: 'Si tienes dudas sobre esta política o quieres que elimine un correo que me enviaste, escríbeme a daniel.leon07@hotmail.com.',
    },
  ],
  en: [
    {
      title: 'About this site',
      body: 'This is the personal portfolio of José Daniel León Sánchez. It is a static site: there are no user accounts, no sign-up and no database behind it.',
    },
    {
      title: 'Data collected',
      body: 'None. The site uses no cookies, no analytics and no tracking pixels, and shares nothing with third parties. Your browsing is not logged.',
    },
    {
      title: 'Contact form',
      body: 'The form does not send anything to a server. Pressing "Send message" opens your own email client with the message already drafted, and you decide whether to send it. If you do, I receive that email with whatever you wrote and use it only to reply to you.',
    },
    {
      title: 'Hosting',
      body: 'The site is published on GitHub Pages. Like any web server, GitHub may log requests (IP address, browser) under its own policies, which are outside my control.',
    },
    {
      title: 'External links',
      body: 'There are links to GitHub, LinkedIn, Google Play and the App Store. Following them takes you off this site, where each provider\'s privacy policy applies.',
    },
    {
      title: 'Contact',
      body: 'If you have questions about this policy, or you want me to delete an email you sent me, write to daniel.leon07@hotmail.com.',
    },
  ],
};

export const ProfileDataSource = {
  menuItems(language: LanguageCode): readonly NavItem[] {
    return MENU_SEEDS.map((seed) => ({
      name: t(seed.label, language),
      route: seed.route,
    }));
  },

  socialLinks(language: LanguageCode): readonly SocialLink[] {
    return [
      {
        name: t(UI_TEXT.GITHUB, language),
        icon: 'github',
        url: ContactInfo.githubUrl,
      },
      {
        name: t(UI_TEXT.LINKED_IN, language),
        icon: 'linkedin',
        url: ContactInfo.linkedInUrl,
      },
    ];
  },

  experience(language: LanguageCode): readonly Experience[] {
    return EXPERIENCE_SEEDS.map((seed) => ({
      company: seed.company,
      companyUrl: seed.companyUrl,
      position: t(seed.position, language),
      location: t(seed.location, language),
      duration: t(seed.duration, language),
      roles: seed.roles.map((role) => t(role, language)),
    }));
  },

  certifications(language: LanguageCode): readonly Certification[] {
    return CERTIFICATION_SEEDS.map((seed) => ({
      title: t(seed.title, language),
      image: seed.image,
      imageSize: seed.imageSize,
      url: seed.url,
      awardedBy: seed.awardedBy,
    }));
  },

  technologyGroups(language: LanguageCode) {
    return TECHNOLOGY_GROUPS.map((group) => ({
      label: t(group.label, language),
      items: group.items,
    }));
  },
  // Mismo contenido en los dos idiomas: se descarga el del idioma activo.
  resume: (language: LanguageCode) =>
    language === 'es'
      ? { path: AssetPath.resumeEs, fileName: ResumeFileNameEs }
      : { path: AssetPath.resume, fileName: ResumeFileName },

  privacyPolicy(language: LanguageCode): readonly LegalSection[] {
    return PRIVACY_SECTIONS[language];
  },
};
