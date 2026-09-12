import {
  AppRoute,
  Certification,
  Experience,
  LanguageCode,
  LocalizedText,
  NavItem,
  SocialLink,
} from '../../../domain/entities';
import { AssetPath, ResumeFileName } from './asset-paths';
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

const EXPERIENCE_SEEDS: ReadonlyArray<{
  company: string;
  companyUrl?: string;
  position: LocalizedText;
  location: LocalizedText;
  duration: LocalizedText;
  roles: readonly LocalizedText[];
}> = [
  {
    company: 'IENTC',
    position: { en: 'Software Developer', es: 'Desarrollador de Software' },
    location: { en: 'Queretaro - Mexico', es: 'Querétaro - México' },
    duration: { en: 'February 2025 - Present', es: 'Febrero 2025 - Actualidad' },
    roles: [
      {
        en: 'Development and implementation of digital tools focused on customer contact, internal operation, and external technology projects.',
        es: 'Desarrollo e implementación de herramientas digitales enfocadas en el contacto con el cliente, la operación interna y proyectos tecnológicos externos.',
      },
      {
        en: "Participation in enterprise connectivity and telecommunications initiatives aligned with IENTC's business ecosystem.",
        es: 'Participación en iniciativas de conectividad empresarial y telecomunicaciones alineadas al ecosistema de negocio de IENTC.',
      },
      {
        en: 'Creation of solutions for business processes, operational support, and customer-facing products, including web projects and internal applications.',
        es: 'Creación de soluciones para procesos de negocio, soporte operativo y productos orientados al cliente, incluyendo proyectos web y aplicaciones internas.',
      },
    ],
  },
  {
    company: 'LeanCe Logistics',
    companyUrl: 'https://leance-logistics.com/',
    position: { en: 'IT and Developer', es: 'IT y Desarrollador' },
    location: { en: 'Queretaro - Mexico', es: 'Querétaro - México' },
    duration: {
      en: 'March 2024 - February 2025',
      es: 'Marzo 2024 - Febrero 2025',
    },
    roles: [
      {
        en: 'Development of mobile applications for inventory of assets in industrial plants using Flutter.',
        es: 'Desarrollo de aplicaciones móviles para inventario de activos en plantas industriales en Flutter.',
      },
      {
        en: 'Implementation of a web application to monitor order status in industrial plants.',
        es: 'Implementación de una aplicación web para monitorear el estado de pedidos en plantas industriales.',
      },
      {
        en: 'Development of a mobile tracking application for real-time inventory management.',
        es: 'Desarrollo de una aplicación de seguimiento móvil para gestionar inventarios en tiempo real.',
      },
    ],
  },
  {
    company: 'Siemens Querétaro',
    companyUrl: 'https://www.siemens.com/',
    position: {
      en: 'Intern in Quality Team',
      es: 'Intern en equipo de calidad',
    },
    location: { en: 'Queretaro - Mexico', es: 'Querétaro - México' },
    duration: {
      en: 'October 2023 - March 2024',
      es: 'Octubre 2023 - Marzo 2024',
    },
    roles: [
      {
        en: 'Development of an automated email system for collecting signatures on procedural documents.',
        es: 'Desarrollo de un sistema automatizado de correos para la recolección de firmas en documentos de procedimientos.',
      },
      {
        en: 'Creation of Power BI reports to control activities and performance in the plant.',
        es: 'Creación de reportes en Power BI para el control de actividades y rendimiento en la planta.',
      },
      {
        en: 'Optimization of processes through automation to improve efficiency.',
        es: 'Optimización de procesos mediante automatización para mejorar la eficiencia.',
      },
    ],
  },
  {
    company: 'Bosch Querétaro',
    companyUrl: 'https://www.bosch.com/',
    position: {
      en: 'Intern in ICO and BPS as Programmer',
      es: 'Intern en ICO y BPS como Programador',
    },
    location: { en: 'Queretaro - Mexico', es: 'Querétaro - México' },
    duration: {
      en: 'October 2022 - October 2023',
      es: 'Octubre 2022 - Octubre 2023',
    },
    roles: [
      {
        en: 'Digitization and automation of processes for operational improvement in Querétaro and Florence plants, USA.',
        es: 'Digitalización y automatización de procesos para la mejora operativa en plantas de Querétaro y Florence, EE.UU.',
      },
      {
        en: 'Implementation of systems to increase efficiency and reduce processing time.',
        es: 'Implementación de sistemas para aumentar la eficiencia y reducir el tiempo de procesamiento.',
      },
      {
        en: 'Development of tools to optimize productivity in the plant.',
        es: 'Desarrollo de herramientas para optimizar la productividad en la planta.',
      },
    ],
  },
  {
    company: 'Refac',
    position: { en: 'Partner and Programmer', es: 'Socio y Programador' },
    location: { en: 'Queretaro - Mexico', es: 'Querétaro - México' },
    duration: { en: '2021 - Present', es: '2021 - Actualidad' },
    roles: [
      {
        en: 'Development and programming of Refac platform, a real-time auction application for buying and selling auto parts.',
        es: 'Desarrollo y programación de la plataforma Refac, una aplicación de subastas en tiempo real para la compra y venta de autopartes.',
      },
      {
        en: 'Responsible for optimizing user experience and ensuring platform security and efficiency.',
        es: 'Responsable de optimizar la experiencia del usuario y garantizar la seguridad y eficiencia de la plataforma.',
      },
      {
        en: 'Implementation of new features and improvements to ensure market competitiveness.',
        es: 'Implementación de nuevas funcionalidades y mejoras para asegurar la competitividad en el mercado.',
      },
    ],
  },
];

const CERTIFICATION_SEEDS: ReadonlyArray<{
  title: LocalizedText;
  image: string;
  imageSize: number;
  url: string;
  awardedBy: string;
}> = [
  {
    title: {
      en: 'Msc In Information Technology',
      es: 'Maestría en Tecnología de la Información',
    },
    image: AssetPath.cmuMastersCert,
    imageSize: 0.325,
    url: 'https://www.cmu.edu/hub/registrar/graduation/diplomas/electronic/validation/index.html',
    awardedBy: 'Carnegie Mellon University',
  },
  {
    title: {
      en: 'Associate Android Developer',
      es: 'Desarrollador Asociado de Android',
    },
    image: AssetPath.associateAndroidDev,
    imageSize: 0.325,
    url: 'https://www.credential.net/b296da88-d6be-4bb5-9756-b13efea3a421',
    awardedBy: 'Google',
  },
  {
    title: { en: 'Cloud Developer', es: 'Desarrollador de Nube' },
    image: AssetPath.cloudDeveloperCert,
    imageSize: 0.325,
    url: 'https://confirm.udacity.com/PJU23DCP',
    awardedBy: 'Udacity',
  },
  {
    title: { en: 'Data Science', es: 'Ciencia de Datos' },
    image: AssetPath.dataScienceCert,
    imageSize: 0.325,
    url: 'https://graduation.udacity.com/confirm/7CGEJAFR',
    awardedBy: 'Udacity',
  },
  {
    title: { en: 'Android Basics', es: 'Conceptos Básicos de Android' },
    image: AssetPath.androidBasicsCert,
    imageSize: 0.325,
    url: 'https://graduation.udacity.com/confirm/9VTDRN5K',
    awardedBy: 'Udacity',
  },
];

const MOBILE_TECHNOLOGIES: readonly string[] = [
  'Flutter',
  'Dart',
  '.NET',
  'Android',
  'Kotlin',
];

const OTHER_TECHNOLOGIES: readonly string[] = [
  'Angular',
  'React',
  'TypeScript',
  'Node JS',
  'PHP',
  'SQL',
  'Git',
  'JavaScript',
  'Google Cloud',
  'C#',
  'C++',
  'HTML 5',
  'CSS 3',
  'Firebase',
  'Figma',
  'Microsoft Word',
  'Microsoft Excel',
  'Microsoft Power Point',
  'Power BI',
  'FlutterFlow',
];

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

  mobileTechnologies: (): readonly string[] => MOBILE_TECHNOLOGIES,
  otherTechnologies: (): readonly string[] => OTHER_TECHNOLOGIES,
  resume: () => ({ path: AssetPath.resume, fileName: ResumeFileName }),
};
