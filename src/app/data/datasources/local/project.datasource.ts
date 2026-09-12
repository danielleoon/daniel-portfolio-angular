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
  platform: 'Android / iOS / Web',
  category: { en: 'E-commerce', es: 'Ecommerce' },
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
    en: 'Refac is a platform designed to facilitate the buying and selling of auto parts through real-time auctions. It allows users to bid online for specific parts, offering a secure and competitive market.',
    es: 'Refac es una plataforma diseñada para facilitar la compra y venta de autopartes a través de subastas en tiempo real. Permite a los usuarios pujar en línea por partes específicas, ofreciendo un mercado seguro y competitivo.',
  },
  isLive: true,
  webUrl: 'https://refac.mx',
  technologyUsed: 'Flutter',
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
    en: 'Bosch Inventory App is designed to enhance productivity by optimizing inventory management in industrial plants.',
    es: 'La aplicación de inventario de Bosch está diseñada para mejorar la productividad optimizando la gestión de inventarios en plantas industriales.',
  },
  technologyUsed: 'Flutter',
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
    en: 'LeanCe AF App is designed for detailed asset inventory in plants, optimizing workflow in foreign trade.',
    es: 'LeanCe AF App está diseñada para inventarios detallados de activos en plantas, optimizando el flujo de trabajo en comercio exterior.',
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
    'Aplicacion enfocada en gestion emocional diaria, journaling y tracking personal. La experiencia busca sentirse intima, segura y ligera, con espacios amplios, tipografia amigable y transiciones suaves sin saturacion visual.',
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
    'Herramienta para vendedores en campo enfocada en cerrar ventas rapido. La prioridad es velocidad operativa, alto contraste, botones grandes, flujo paso a paso y feedback inmediato para trabajar incluso bajo el sol.',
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
    'Portal para clientes residenciales de internet con una experiencia moderna, simple y accesible. La propuesta visual se apoya en una UI limpia con cards de consumo, pagos y plan, usando un lenguaje cercano y amigable.',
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
    'Landing corporativa para una empresa de telecomunicaciones empresariales. El enfoque es transmitir confianza, capacidad operativa y soporte, con secciones claras, mensajes directos y una presencia visual B2B fuerte.',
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
    'Landing enfocada en internet residencial con una comunicacion mas dinamica y directa. La prioridad es destacar velocidad, precio y facilidad de contratacion mediante beneficios claros y CTAs visibles.',
  technologyUsed: 'Web',
};

const ARSE_POLIZAS_JURIDICAS: ProjectSeed = {
  id: 'arse-polizas-juridicas',
  title: 'Arse Polizas Juridicas',
  platform: 'Web App',
  category: 'SaaS legal documental',
  primaryColor: '#0F172A',
  navTitleColor: '#0F172A',
  navSelectedTitleColor: '#0F172A',
  appLogoColor: '#0F172A',
  image: AssetPath.works,
  projectAssets: [AssetPath.works],
  portfolioDescription:
    'Sistema documental y legal para contratos y polizas juridicas. La experiencia esta pensada para transmitir orden, seguridad y formalidad mediante tablas limpias, jerarquia clara y cero distracciones.',
  technologyUsed: 'Web',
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
