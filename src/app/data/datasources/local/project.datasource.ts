import { LanguageCode, LocalizedText, Project } from '../../../domain/entities';
import { AssetPath } from './asset-paths';

/** Colores por defecto del navbar cuando el proyecto no define los suyos. */
const DEFAULT_NAV_TITLE = '#757575';
const DEFAULT_NAV_SELECTED_TITLE = '#2E2E2E';
const DEFAULT_APP_LOGO = '#2E2E2E';

/** Proyecto tal como se declara aquí: con los textos en los dos idiomas. */
interface ProjectSeed {
  readonly id: string;
  readonly title: string | LocalizedText;
  readonly subtitle?: string | LocalizedText;
  readonly category: string | LocalizedText;
  readonly platform: string | LocalizedText;
  readonly portfolioDescription: string | LocalizedText;
  readonly technologyUsed?: string;
  readonly designer?: string;
  readonly image: string;
  readonly coverUrl?: string;
  readonly projectAssets?: readonly string[];
  readonly primaryColor: string;
  readonly navTitleColor?: string;
  readonly navSelectedTitleColor?: string;
  readonly appLogoColor?: string;
  readonly isPublic?: boolean;
  readonly isOnPlayStore?: boolean;
  readonly isLive?: boolean;
  readonly hasBeenReleased?: boolean;
  readonly gitHubUrl?: string;
  readonly playStoreUrl?: string;
  readonly appStoreUrl?: string;
  readonly webUrl?: string;
}

function resolve(value: string | LocalizedText, language: LanguageCode): string {
  return typeof value === 'string' ? value : value[language];
}

function toProject(seed: ProjectSeed, language: LanguageCode): Project {
  return {
    id: seed.id,
    routeId: seed.id,
    title: resolve(seed.title, language),
    subtitle: resolve(seed.subtitle ?? seed.title, language),
    category: resolve(seed.category, language),
    platform: resolve(seed.platform, language),
    portfolioDescription: resolve(seed.portfolioDescription, language),
    technologyUsed: seed.technologyUsed,
    designer: seed.designer,
    image: seed.image,
    coverUrl: seed.coverUrl ?? seed.image,
    hasCover: seed.image !== AssetPath.works,
    projectAssets: seed.projectAssets ?? [],
    primaryColor: seed.primaryColor,
    navTitleColor: seed.navTitleColor ?? DEFAULT_NAV_TITLE,
    navSelectedTitleColor: seed.navSelectedTitleColor ?? DEFAULT_NAV_SELECTED_TITLE,
    appLogoColor: seed.appLogoColor ?? DEFAULT_APP_LOGO,
    isPublic: seed.isPublic ?? false,
    isOnPlayStore: seed.isOnPlayStore ?? false,
    isLive: seed.isLive ?? false,
    hasBeenReleased: seed.hasBeenReleased ?? true,
    gitHubUrl: seed.gitHubUrl,
    playStoreUrl: seed.playStoreUrl,
    appStoreUrl: seed.appStoreUrl,
    webUrl: seed.webUrl,
  };
}

const REFAC: ProjectSeed = {
  id: 'refac',
  title: 'Refac',
  platform: 'Web',
  category: { en: 'Marketplace', es: 'Marketplace' },
  designer: 'Daniel León',
  primaryColor: '#2E5086',
  navSelectedTitleColor: '#2E5086',
  appLogoColor: '#2E5086',
  image: AssetPath.refacCover,
  projectAssets: [
    AssetPath.refac1,
    AssetPath.refac2,
    AssetPath.refac3,
    AssetPath.refac4,
  ],
  portfolioDescription: {
    en: 'A marketplace for collision auto parts, built end to end on my own: public site and seller/admin panel in React, Node.js and Express backend, MySQL database. It ships 14 functional modules — catalog, faceted search, cart, authentication, seller panel, order tracking, escrow-style payments released after delivery, refunds and fraud prevention, buyer-seller chat and an admin panel — behind a versioned REST API (/api/v1) with Bearer Token authentication. It runs on DigitalOcean with Nginx, PM2 and Spaces, separate DEV and PROD environments and automated deployments through GitHub Actions. Currently an MVP in development.',
    es: 'Marketplace de autopartes de colisión, construido de extremo a extremo por mí: sitio público y panel de vendedor y administración en React, backend en Node.js y Express, base de datos MySQL. Incluye 14 módulos funcionales —catálogo, búsqueda con filtros, carrito, autenticación, panel de vendedor, seguimiento de pedidos, pagos en garantía que se liberan tras la entrega, reembolsos y prevención de fraude, chat entre comprador y vendedor y panel de administración— detrás de una API REST versionada (/api/v1) con autenticación por Bearer Token. Corre en DigitalOcean con Nginx, PM2 y Spaces, con entornos DEV y PROD separados y despliegues automáticos por GitHub Actions. Hoy es un MVP en desarrollo.',
  },
  isLive: true,
  webUrl: 'https://refac.mx',
  technologyUsed: 'React · Node.js · Express · MySQL · DigitalOcean',
};

const BOSCH_INV: ProjectSeed = {
  id: 'bosch-inv',
  title: 'Bosch Inventory App',
  platform: 'Web / Android / iOS',
  category: { en: 'Productivity App', es: 'App productiva' },
  primaryColor: '#0470B9',
  navSelectedTitleColor: '#0470B9',
  appLogoColor: '#0470B9',
  image: AssetPath.boschInvCover,
  projectAssets: [AssetPath.boschInv2, AssetPath.boschInv1, AssetPath.boschInv3],
  portfolioDescription: {
    en: 'Real-time inventory management for the Querétaro and Florence (USA) plants, integrated with SAP. I led and built it, and it cut processing time by 2 days. Plant staff capture on mobile and the data lands straight in the system the business already ran on.',
    es: 'Gestión de inventario en tiempo real para las plantas de Querétaro y Florence (EE. UU.), integrada con SAP. Lo lideré y construí, y redujo 2 días el tiempo de proceso. El personal captura desde el móvil y el dato entra directo al sistema con el que ya operaba el negocio.',
  },
  technologyUsed: 'Flutter · PHP · SAP',
};

const BOSCH_SS: ProjectSeed = {
  id: 'bosch-ss',
  title: 'Bosch Smart Screens App',
  platform: 'Android / iOS / Linux',
  category: { en: 'Productivity App', es: 'App productiva' },
  designer: 'Daniel León',
  primaryColor: '#D51317',
  navTitleColor: '#D51317',
  navSelectedTitleColor: '#D51317',
  appLogoColor: '#D51317',
  image: AssetPath.boschSsCover,
  projectAssets: [AssetPath.boschSs1, AssetPath.boschSs2, AssetPath.boschSs3],
  portfolioDescription: {
    en: 'Smart Screens App is used to program announcements and inform the plant about current events.',
    es: 'La aplicación de pantallas inteligentes se usa para programar anuncios e informar a la planta sobre eventos actuales.',
  },
  technologyUsed: 'Flutter',
};

const BOSCH_CERT: ProjectSeed = {
  id: 'bosch-cert',
  title: 'Bosch Certifications App',
  // El proyecto original usa el propio nombre como categoría; se conserva.
  category: 'Bosch Certifications App',
  platform: 'Web / Android / iOS',
  designer: 'Daniel León',
  primaryColor: '#01A053',
  navTitleColor: '#01A053',
  navSelectedTitleColor: '#01A053',
  appLogoColor: '#01A053',
  image: AssetPath.boschCertCover,
  projectAssets: [AssetPath.boschCert1, AssetPath.boschCert2, AssetPath.boschCert3],
  portfolioDescription: {
    en: 'The app provides a control panel for the human resources department to manage and track active certifications, including detailed reports and compliance management.',
    es: 'La aplicación ofrece un panel de control para el departamento de recursos humanos, permitiendo gestionar y rastrear certificaciones activas, incluyendo reportes detallados y gestión de cumplimiento.',
  },
  technologyUsed: 'Flutter',
};

const LEANCEAF: ProjectSeed = {
  id: 'leanceaf',
  title: 'LeanCe AF App',
  subtitle: {
    en: 'App for asset inventory in industrial plants.',
    es: 'Aplicación para inventario de activos en plantas.',
  },
  category: { en: 'Productivity App', es: 'App productiva' },
  designer: 'Daniel León',
  platform: 'Android / IOS',
  primaryColor: '#273061',
  navTitleColor: '#273061',
  navSelectedTitleColor: '#212455',
  appLogoColor: '#273061',
  image: AssetPath.leanceafCover,
  projectAssets: [AssetPath.leanceaf1, AssetPath.leanceaf2, AssetPath.leanceaf3],
  portfolioDescription: {
    en: 'Asset inventory inside industrial plants, published on Google Play. Built to keep working with intermittent connectivity, with IoT devices integrated for real-time tracking and data capture on the floor.',
    es: 'Inventario de activos dentro de plantas industriales, publicada en Google Play. Construida para seguir funcionando con conectividad intermitente, con dispositivos IoT integrados para rastreo y captura de datos en tiempo real en piso.',
  },
  isOnPlayStore: true,
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.leance.af_app',
  technologyUsed: 'Flutter',
};

const LEANCEPREV: ProjectSeed = {
  id: 'leanceprev',
  title: 'LeanCe Previos App',
  platform: 'Android / IOS',
  category: { en: 'Productivity App', es: 'App productiva' },
  designer: 'Daniel León',
  primaryColor: '#273061',
  navTitleColor: '#273061',
  navSelectedTitleColor: '#273061',
  image: AssetPath.leanceprevCover,
  projectAssets: [
    AssetPath.leanceprev1,
    AssetPath.leanceprev2,
    AssetPath.leanceprev3,
    AssetPath.leanceprev4,
  ],
  portfolioDescription: {
    en: 'LeanCe Previos App is a tool for tracking customs entries and ensuring compliance in the customs process.',
    es: 'LeanCe Previos App es una herramienta para rastrear los previos en aduanas y asegurar el cumplimiento en el proceso aduanero.',
  },
  isOnPlayStore: true,
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.leance.previos_app',
  technologyUsed: 'Flutter',
};

const NOUMI: ProjectSeed = {
  id: 'noumi',
  title: 'Noumi',
  platform: 'Mobile App + Web Companion',
  category: 'Bienestar emocional',
  primaryColor: '#585391',
  navTitleColor: '#585391',
  navSelectedTitleColor: '#585391',
  appLogoColor: '#585391',
  image: AssetPath.noumi1,
  projectAssets: [AssetPath.noumi2],
  portfolioDescription:
    'Aplicación de bienestar emocional con seguimiento diario, journaling y métricas personales. Publicada en Google Play y App Store, con web acompañante. El reto fue que se sintiera íntima y segura: espacios amplios, tipografía amigable y transiciones suaves, sin saturación visual.',
  isOnPlayStore: true,
  isLive: true,
  webUrl: 'https://www.noumi.mx/inicio',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=mx.noumi.app',
  appStoreUrl: 'https://apps.apple.com/mx/app/noumi/id6744339024',
  technologyUsed: 'Flutter',
};

const LULUNET_VENTAS: ProjectSeed = {
  id: 'lulunet-ventas',
  title: 'Lulunet Ventas',
  platform: 'Mobile App',
  category: 'Sistema de ventas',
  primaryColor: '#EDFF00',
  navTitleColor: '#000000',
  navSelectedTitleColor: '#EDFF00',
  appLogoColor: '#000000',
  image: AssetPath.lulunetSales1,
  projectAssets: [AssetPath.lulunetSales2],
  portfolioDescription:
    'Herramienta de venta en campo publicada en Google Play. Está diseñada para cerrar una venta en la calle y bajo el sol: alto contraste, objetivos táctiles grandes, flujo paso a paso y respuesta inmediata en cada acción.',
  isOnPlayStore: true,
  playStoreUrl:
    'https://play.google.com/store/apps/details?id=mx.lulunet.sales.app&hl=es',
  technologyUsed: 'Flutter',
};

const LULUNET_CLIENTES: ProjectSeed = {
  id: 'lulunet-clientes',
  title: 'Lulunet Clientes',
  platform: 'Mobile App + Web',
  category: 'Portal para clientes',
  primaryColor: '#EDFF00',
  navTitleColor: '#000000',
  navSelectedTitleColor: '#EDFF00',
  appLogoColor: '#000000',
  image: AssetPath.works,
  projectAssets: [AssetPath.works],
  portfolioDescription:
    'Portal de autoservicio para clientes de internet residencial: consumo, pagos y plan contratado en un mismo lugar. El objetivo era reducir las llamadas a soporte, así que la interfaz evita la jerga técnica y resuelve cada consulta en una pantalla.',
  technologyUsed: 'Flutter',
};

const IENTC_LANDING_PAGE: ProjectSeed = {
  id: 'landing-ientc',
  title: 'Landing Page Ientc',
  platform: 'Web',
  category: 'Landing page',
  primaryColor: '#DC2626',
  navTitleColor: '#000000',
  navSelectedTitleColor: '#DC2626',
  appLogoColor: '#DC2626',
  image: AssetPath.works,
  projectAssets: [AssetPath.works],
  portfolioDescription:
    'Landing corporativa para telecomunicaciones empresariales. El encargo era transmitir capacidad operativa y respaldo ante clientes B2B, con mensajes directos y una jerarquía que lleva a contacto sin rodeos.',
  technologyUsed: 'Web',
};

const LULUNET_LANDING_PAGE: ProjectSeed = {
  id: 'landing-lulunet',
  title: 'Landing Page Lulunet',
  platform: 'Web',
  category: 'Landing page',
  primaryColor: '#EDFF00',
  navTitleColor: '#000000',
  navSelectedTitleColor: '#EDFF00',
  appLogoColor: '#000000',
  image: AssetPath.works,
  projectAssets: [AssetPath.works],
  portfolioDescription:
    'Landing de internet residencial con una comunicación más directa que la corporativa. Prioriza lo que decide una contratación: velocidad, precio y lo fácil que es empezar.',
  technologyUsed: 'Web',
};

const ARSE_POLIZAS_JURIDICAS: ProjectSeed = {
  id: 'arse-polizas-juridicas',
  title: { en: 'Contract Automation System', es: 'Automatización de Contratos' },
  platform: 'Web + Mobile App',
  category: { en: 'Legal document SaaS', es: 'SaaS legal documental' },
  primaryColor: '#0F172A',
  navTitleColor: '#0F172A',
  navSelectedTitleColor: '#0F172A',
  appLogoColor: '#0F172A',
  image: AssetPath.works,
  projectAssets: [],
  portfolioDescription: {
    en: 'A full-stack system for a legal insurance firm that automates generating and managing contracts and legal policies, replacing a process that was done document by document. I designed the SQL data architecture and built two interfaces on a shared Node.js backend — a Flutter app for the field and an Angular panel for the office — with infrastructure on DigitalOcean and S3 storage for the documents.',
    es: 'Sistema full stack para una firma de seguros jurídicos que automatiza la generación y gestión de contratos y pólizas, sustituyendo un proceso que se hacía documento por documento. Diseñé la arquitectura de datos en SQL y construí dos interfaces sobre un mismo backend en Node.js —una app en Flutter para campo y un panel en Angular para oficina—, con infraestructura en DigitalOcean y almacenamiento S3 para los documentos.',
  },
  technologyUsed: 'Flutter · Angular · Node.js · SQL · DigitalOcean',
};

/** Mismo orden que `Data.projects` en el proyecto Flutter. */
const ALL_PROJECT_SEEDS: readonly ProjectSeed[] = [
  REFAC,
  BOSCH_INV,
  BOSCH_SS,
  BOSCH_CERT,
  LEANCEAF,
  LEANCEPREV,
  NOUMI,
  LULUNET_VENTAS,
  LULUNET_CLIENTES,
  IENTC_LANDING_PAGE,
  LULUNET_LANDING_PAGE,
  ARSE_POLIZAS_JURIDICAS,
];

/** Mismo orden que `Data.recentWorks`. */
const RECENT_WORK_SEEDS: readonly ProjectSeed[] = [
  REFAC,
  BOSCH_INV,
  BOSCH_SS,
  BOSCH_CERT,
  LEANCEAF,
  LEANCEPREV,
];

export const ProjectDataSource = {
  all(language: LanguageCode): readonly Project[] {
    return ALL_PROJECT_SEEDS.map((seed) => toProject(seed, language));
  },
  recentWorks(language: LanguageCode): readonly Project[] {
    return RECENT_WORK_SEEDS.map((seed) => toProject(seed, language));
  },
};
