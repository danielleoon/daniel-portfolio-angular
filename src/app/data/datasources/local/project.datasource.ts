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
  readonly problem: string | LocalizedText;
  readonly impact: readonly (string | LocalizedText)[];
  readonly architecture: string | LocalizedText;
  readonly highlights: readonly (string | LocalizedText)[];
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
    problem: resolve(seed.problem, language),
    impact: seed.impact.map((item) => resolve(item, language)),
    architecture: resolve(seed.architecture, language),
    highlights: seed.highlights.map((item) => resolve(item, language)),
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
  subtitle: {
    en: 'Reverse auction for auto parts: ask for the part, let sellers compete.',
    es: 'Subasta inversa de autopartes: pides la pieza y los vendedores compiten.',
  },
  platform: 'iOS / Android / Web',
  category: { en: 'Marketplace', es: 'Marketplace' },
  designer: 'Daniel León',
  primaryColor: '#2E5086',
  navSelectedTitleColor: '#2E5086',
  appLogoColor: '#2E5086',
  image: AssetPath.refacCover,
  coverUrl: AssetPath.refacHero,
  projectAssets: [
    AssetPath.refacApp,
    AssetPath.refac3d,
    AssetPath.refacEcosystem,
    AssetPath.refacWeb,
    AssetPath.refacHow,
    AssetPath.refacTrust,
    AssetPath.refacPromo,
  ],
  portfolioDescription: {
    en: 'A reverse-auction marketplace for collision auto parts that I designed and built end to end, on my own: two Flutter apps (buyers and sellers), a 3D website, an admin panel and the API with payments and shipping behind them.',
    es: 'Marketplace de subasta inversa de autopartes de colisión que diseñé y construí de extremo a extremo, yo solo: dos apps Flutter (compradores y vendedores), un sitio web en 3D, un panel de administración y la API con pagos y envíos detrás.',
  },
  problem: {
    en: 'Buying a collision part means calling yard after yard or asking in WhatsApp groups: no comparable prices, no stock visibility and no guarantee the part arrives as described. The money moves before anyone has seen the piece.',
    es: 'Comprar una pieza de colisión significa llamar a yonke tras yonke o preguntar en grupos de WhatsApp: sin precios comparables, sin saber qué hay en existencia y sin garantía de que la pieza llegue como la describieron. El dinero se mueve antes de que nadie haya visto la refacción.',
  },
  impact: [
    { en: 'The buyer asks once and salvage yards, parts stores and junkyards compete with price, shipping and reputation in plain sight.', es: 'El comprador pide una sola vez y desarmaderos, refaccionarias y yonkes compiten con precio, envío y reputación a la vista.' },
    { en: 'Payment is held and released to the seller only after delivery, so neither side carries the risk alone.', es: 'El pago se retiene y se libera al vendedor solo tras la entrega, para que ninguna de las dos partes cargue sola con el riesgo.' },
    { en: 'Shipping labels, rates and tracking come from DHL Express inside the order, with no manual step.', es: 'Guía, tarifa y rastreo de DHL Express se generan dentro del pedido, sin pasos manuales.' },
    { en: 'A 215-endpoint API migrated from JavaScript to TypeScript with the same contract, so the live apps never noticed.', es: 'Una API de 215 endpoints migrada de JavaScript a TypeScript con el mismo contrato, sin que las apps en producción lo notaran.' },
  ],
  architecture: {
    en: 'Two Flutter apps with Clean Architecture and BLoC, a React + Three.js website, an Angular admin panel, and a TypeScript API on Express with Clean Architecture and Prisma over MySQL. Files live in DigitalOcean Spaces (S3); Nginx and PM2 serve separate DEV and PROD environments deployed with GitHub Actions.',
    es: 'Dos apps Flutter con Clean Architecture y BLoC, un sitio en React + Three.js, un panel de administración en Angular y una API en TypeScript sobre Express con Clean Architecture y Prisma sobre MySQL. Los archivos viven en DigitalOcean Spaces (S3); Nginx y PM2 sirven entornos DEV y PROD separados, desplegados con GitHub Actions.',
  },
  highlights: [
    { en: 'Payments and seller payouts with Stripe Connect, plus refunds and an internal ledger.', es: 'Pagos y pagos a vendedores con Stripe Connect, más reembolsos y un ledger contable interno.' },
    { en: 'JWT authentication with rotating refresh tokens and reuse detection, coexisting with legacy sessions so nobody was logged out.', es: 'Autenticación JWT con refresh rotativo y detección de reuso, conviviendo con las sesiones anteriores para que nadie perdiera su sesión.' },
    { en: 'AI with a strict JSON schema to estimate part dimensions and vehicle compatibility, with a fallback when the service is unavailable.', es: 'IA con esquema JSON estricto para estimar dimensiones de la pieza y compatibilidad con vehículos, con respaldo cuando el servicio no está disponible.' },
    { en: 'Scheduled jobs for expired offers, payouts, deliveries and shipping deadlines; API documented with Swagger and tested with Vitest and Supertest.', es: 'Tareas programadas para ofertas vencidas, pagos, entregas y plazos de envío; API documentada con Swagger y probada con Vitest y Supertest.' },
  ],
  isLive: true,
  webUrl: 'https://refac.mx',
  technologyUsed: 'Flutter · React · Three.js · Angular · TypeScript · Express · Prisma · MySQL · Stripe · DHL API · OpenAI · DigitalOcean',
};

const BOSCH_INV: ProjectSeed = {
  id: 'bosch-inv',
  title: 'Bosch Inventory App',
  platform: 'Web / Android / iOS',
  category: { en: 'Industrial operations', es: 'Operación industrial' },
  primaryColor: '#0470B9',
  navSelectedTitleColor: '#0470B9',
  appLogoColor: '#0470B9',
  image: AssetPath.boschInvCover,
  projectAssets: [AssetPath.boschInv2, AssetPath.boschInv1, AssetPath.boschInv3],
  portfolioDescription: {
    en: 'Real-time inventory for the Bosch plants in Querétaro and Florence (USA), integrated with SAP. I led the project and built it.',
    es: 'Inventario en tiempo real para las plantas de Bosch en Querétaro y Florence (EE. UU.), integrado con SAP. Lideré el proyecto y lo construí.',
  },
  problem: {
    en: 'Inventory was captured on paper on the floor and typed into SAP later. For two days the system and the shelves disagreed, and every decision taken in between was based on a number that was already wrong.',
    es: 'El inventario se capturaba en papel en piso y se volcaba a SAP después. Durante dos días el sistema y el anaquel no coincidían, y cada decisión tomada en ese lapso partía de un número que ya estaba mal.',
  },
  impact: [
    { en: 'Cut processing time by 2 days by removing the gap between counting and recording.', es: 'Redujo 2 días el tiempo de proceso al eliminar el hueco entre contar y registrar.' },
    { en: 'Deployed across two plants on different continents: Querétaro and Florence, USA.', es: 'Desplegado en dos plantas de continentes distintos: Querétaro y Florence, EE. UU.' },
    { en: 'I led it: 1 of the 2 strategic projects I was put in charge of during the internship.', es: 'Lo lideré: 1 de los 2 proyectos estratégicos que me asignaron durante la estancia.' },
  ],
  architecture: {
    en: 'Flutter application following Clean Architecture, against a PHP backend that talks to SAP. Capture works offline and syncs when the device recovers signal, because coverage inside a plant is not a given.',
    es: 'Aplicación Flutter siguiendo Clean Architecture, contra un backend en PHP que conversa con SAP. La captura funciona sin conexión y sincroniza cuando el dispositivo recupera señal, porque la cobertura dentro de una planta no se da por hecha.',
  },
  highlights: [
    { en: 'Integration with SAP, the system the business already ran on: no parallel database, no double entry.', es: 'Integración con SAP, el sistema con el que ya operaba el negocio: sin base de datos paralela ni doble captura.' },
    { en: 'Built for shared devices and gloved hands: large targets, unambiguous states, no decoration.', es: 'Pensada para dispositivos compartidos y manos con guante: objetivos grandes, estados inequívocos, cero decoración.' },
  ],
  technologyUsed: 'Flutter · Clean Architecture · PHP · SAP',
};

const BOSCH_SS: ProjectSeed = {
  id: 'bosch-ss',
  title: 'Bosch Smart Screens',
  platform: 'Android / iOS / Linux',
  category: { en: 'Internal communication', es: 'Comunicación interna' },
  designer: 'Daniel León',
  primaryColor: '#D51317',
  navTitleColor: '#D51317',
  navSelectedTitleColor: '#D51317',
  appLogoColor: '#D51317',
  image: AssetPath.boschSsCover,
  projectAssets: [AssetPath.boschSs1, AssetPath.boschSs2, AssetPath.boschSs3],
  portfolioDescription: {
    en: 'Content scheduling for the screens spread across the Bosch plant: what is shown, on which screen and for how long.',
    es: 'Programación de contenido para las pantallas repartidas por la planta de Bosch: qué se muestra, en qué pantalla y durante cuánto tiempo.',
  },
  problem: {
    en: 'Announcements reached the plant by printed sheet and word of mouth. Updating what a screen showed meant walking to it with a USB stick, so screens drifted out of date and people stopped looking at them.',
    es: 'Los anuncios llegaban a planta en hoja impresa y de boca en boca. Actualizar lo que mostraba una pantalla implicaba caminar hasta ella con una memoria USB, así que las pantallas se desactualizaban y la gente dejaba de mirarlas.',
  },
  impact: [
    { en: 'Publishing to any plant screen stopped requiring physically walking to it.', es: 'Publicar en cualquier pantalla de planta dejó de exigir caminar hasta ella.' },
    { en: 'Runs on the low-cost Linux players already installed, with no hardware replacement.', es: 'Corre sobre los reproductores Linux de bajo costo ya instalados, sin reemplazar hardware.' },
  ],
  architecture: {
    en: 'Flutter with Clean Architecture for the scheduling app on Android and iOS, plus a Linux build running on the players driving the screens. The same codebase covers the phone that schedules and the device that displays.',
    es: 'Flutter con Clean Architecture para la aplicación de programación en Android e iOS, más una compilación Linux que corre en los reproductores que gobiernan las pantallas. La misma base de código cubre el teléfono que programa y el equipo que muestra.',
  },
  highlights: [
    { en: 'One Flutter codebase targeting three platforms, including embedded Linux.', es: 'Una sola base de código Flutter para tres plataformas, incluido Linux embebido.' },
    { en: 'Scheduling by screen and time window, so each area sees what concerns it.', es: 'Programación por pantalla y ventana horaria, para que cada área vea lo que le concierne.' },
  ],
  technologyUsed: 'Flutter · Clean Architecture · Linux embebido',
};

const BOSCH_CERT: ProjectSeed = {
  id: 'bosch-cert',
  title: 'Bosch Certifications',
  category: { en: 'Compliance', es: 'Cumplimiento' },
  platform: 'Web / Android / iOS',
  designer: 'Daniel León',
  primaryColor: '#01A053',
  navTitleColor: '#01A053',
  navSelectedTitleColor: '#01A053',
  appLogoColor: '#01A053',
  image: AssetPath.boschCertCover,
  projectAssets: [AssetPath.boschCert1, AssetPath.boschCert2, AssetPath.boschCert3],
  portfolioDescription: {
    en: 'Tracking of which certifications each associate holds and which ones are about to expire, with a control panel for Human Resources.',
    es: 'Control de qué certificaciones tiene cada asociado y cuáles están por vencer, con un panel para Recursos Humanos.',
  },
  problem: {
    en: 'Certifications lived in spreadsheets owned by different areas. Nobody could answer who was certified to operate what today, and an expiry was usually discovered during an audit rather than before it.',
    es: 'Las certificaciones vivían en hojas de cálculo de distintas áreas. Nadie podía responder quién estaba certificado para operar qué el día de hoy, y un vencimiento solía descubrirse durante una auditoría en vez de antes.',
  },
  impact: [
    { en: 'Certification status became visible plant-wide from a single source instead of scattered spreadsheets.', es: 'El estatus de certificaciones pasó a ser visible en toda la planta desde una sola fuente, en lugar de hojas dispersas.' },
    { en: 'Removed the information loss that happened every time a record was handed between areas.', es: 'Eliminó la pérdida de información que ocurría cada vez que un registro pasaba de un área a otra.' },
  ],
  architecture: {
    en: 'Flutter with Clean Architecture for the mobile client and a web panel for HR, both against the same backend so consultation and administration never diverge.',
    es: 'Flutter con Clean Architecture para el cliente móvil y un panel web para RR. HH., ambos contra el mismo backend para que consulta y administración no diverjan.',
  },
  highlights: [
    { en: 'Expiry alerting: the system warns before the certification lapses, not after.', es: 'Alertas de vencimiento: el sistema avisa antes de que la certificación caduque, no después.' },
    { en: 'Reporting designed to be handed straight to an auditor.', es: 'Reportes pensados para entregarse directo a un auditor.' },
  ],
  technologyUsed: 'Flutter · Clean Architecture',
};

const LEANCEAF: ProjectSeed = {
  id: 'leanceaf',
  title: 'LeanCe AF',
  subtitle: {
    en: 'Asset inventory inside industrial plants.',
    es: 'Inventario de activos dentro de plantas industriales.',
  },
  category: { en: 'Industrial operations', es: 'Operación industrial' },
  designer: 'Daniel León',
  platform: 'Android / iOS',
  primaryColor: '#273061',
  navTitleColor: '#273061',
  navSelectedTitleColor: '#212455',
  appLogoColor: '#273061',
  image: AssetPath.leanceafCover,
  coverUrl: AssetPath.leanceafHero,
  projectAssets: [AssetPath.leanceafCapture, AssetPath.leanceafEvidence, AssetPath.leanceaf1, AssetPath.leanceaf2, AssetPath.leanceaf3],
  portfolioDescription: {
    en: 'Asset inventory for industrial plants, with IoT devices feeding tracking and capture in real time. Published on Google Play.',
    es: 'Inventario de activos para plantas industriales, con dispositivos IoT alimentando el rastreo y la captura en tiempo real. Publicada en Google Play.',
  },
  problem: {
    en: 'Counting assets across a plant meant walking it with a clipboard. By the time the sheet was digitised, equipment had already moved, and foreign-trade paperwork depends on knowing exactly where each asset is.',
    es: 'Contar activos en una planta implicaba recorrerla con tabla y hoja. Para cuando la hoja se digitalizaba, el equipo ya se había movido, y el papeleo de comercio exterior depende de saber exactamente dónde está cada activo.',
  },
  impact: [
    { en: 'Published on Google Play and used daily by on-site staff I trained myself.', es: 'Publicada en Google Play y usada a diario por el personal en sitio que yo mismo capacité.' },
    { en: 'Keeps working with intermittent connectivity, the normal condition inside a plant.', es: 'Sigue funcionando con conectividad intermitente, que es la condición normal dentro de una planta.' },
    { en: 'Asset location stopped depending on someone remembering to update a spreadsheet.', es: 'La ubicación de un activo dejó de depender de que alguien recordara actualizar una hoja de cálculo.' },
  ],
  architecture: {
    en: 'Flutter with Clean Architecture and a local-first data layer: capture writes to the device and reconciles against the server when signal returns, so losing coverage never loses a count.',
    es: 'Flutter con Clean Architecture y una capa de datos local primero: la captura escribe en el dispositivo y reconcilia contra el servidor cuando vuelve la señal, de modo que perder cobertura nunca pierde un conteo.',
  },
  highlights: [
    { en: 'IoT device integration for real-time tracking and data capture on the plant floor.', es: 'Integración de dispositivos IoT para rastreo y captura de datos en tiempo real en piso.' },
    { en: 'Offline-first synchronisation with conflict reconciliation on reconnect.', es: 'Sincronización offline-first con reconciliación de conflictos al reconectar.' },
    { en: 'Scanning as the primary input, because typing a code with gloves on is where errors come from.', es: 'Escaneo como entrada principal, porque teclear un código con guantes es de donde salen los errores.' },
  ],
  isOnPlayStore: true,
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.leance.af_app',
  technologyUsed: 'Flutter · Clean Architecture · IoT',
};

const LEANCEPREV: ProjectSeed = {
  id: 'leanceprev',
  title: 'LeanCe Previos',
  platform: 'Android / iOS',
  category: { en: 'Customs operations', es: 'Operación aduanal' },
  designer: 'Daniel León',
  primaryColor: '#273061',
  navTitleColor: '#273061',
  navSelectedTitleColor: '#273061',
  image: AssetPath.leanceprevCover,
  coverUrl: AssetPath.leanceprevHero,
  projectAssets: [
    AssetPath.leanceprevCapture,
    AssetPath.leanceprevList,
    AssetPath.leanceprev1,
    AssetPath.leanceprev2,
    AssetPath.leanceprev3,
    AssetPath.leanceprev4,
  ],
  portfolioDescription: {
    en: 'Capture of customs pre-inspections in the yard, with the photographic evidence attached to each record. Published on Google Play.',
    es: 'Captura de previos aduanales en patio, con la evidencia fotográfica adjunta a cada registro. Publicada en Google Play.',
  },
  problem: {
    en: 'A pre-inspection is done outdoors, next to the container, and was written on paper with photos taken on a personal phone. Evidence and record travelled separately and had to be matched back in the office, when a discrepancy is expensive to resolve.',
    es: 'Un previo se hace a la intemperie, junto al contenedor, y se anotaba en papel con fotos tomadas desde un teléfono personal. Evidencia y registro viajaban por separado y había que emparejarlos de vuelta en oficina, cuando una discrepancia ya sale cara de resolver.',
  },
  impact: [
    { en: 'Published on Google Play and used in the yard, where the inspection actually happens.', es: 'Publicada en Google Play y usada en patio, que es donde ocurre la inspección.' },
    { en: 'Evidence and record are captured together, so nothing has to be matched up afterwards.', es: 'Evidencia y registro se capturan juntos, así que nada tiene que emparejarse después.' },
  ],
  architecture: {
    en: 'Flutter with Clean Architecture, offline-first: the inspection is completed and photographed without signal and uploads once the device reconnects.',
    es: 'Flutter con Clean Architecture, offline-first: el previo se completa y fotografía sin señal y se sube en cuanto el dispositivo reconecta.',
  },
  highlights: [
    { en: 'Photographic evidence bound to the record, timestamped at capture.', es: 'Evidencia fotográfica ligada al registro y sellada con la hora de captura.' },
    { en: 'Designed for outdoor use: high contrast and large targets under direct sunlight.', es: 'Diseñada para exteriores: alto contraste y objetivos grandes bajo luz directa.' },
  ],
  isOnPlayStore: true,
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.leance.previos_app',
  technologyUsed: 'Flutter · Clean Architecture',
};

const NOUMI: ProjectSeed = {
  id: 'noumi',
  title: 'Noumi',
  platform: 'Android / iOS / Web',
  category: { en: 'Emotional wellbeing', es: 'Bienestar emocional' },
  primaryColor: '#585391',
  navTitleColor: '#585391',
  navSelectedTitleColor: '#585391',
  appLogoColor: '#585391',
  image: AssetPath.noumiCover,
  coverUrl: AssetPath.noumiHero,
  projectAssets: [AssetPath.noumiApp, AssetPath.noumiJourney, AssetPath.noumi2],
  portfolioDescription: {
    en: 'Daily emotional tracking, journaling and personal metrics. Published on Google Play and the App Store, with a companion website.',
    es: 'Seguimiento emocional diario, journaling y métricas personales. Publicada en Google Play y App Store, con web acompañante.',
  },
  problem: {
    en: 'Wellbeing apps ask people to write down what they feel, which is the moment they are least willing to fight an interface. Anything that feels like filling out a form gets abandoned within a week.',
    es: 'Las aplicaciones de bienestar piden escribir lo que uno siente, que es justo el momento en que menos ganas hay de pelear con una interfaz. Todo lo que se parezca a llenar un formulario se abandona en una semana.',
  },
  impact: [
    { en: 'Shipped on both stores: Google Play and the App Store, from a single codebase.', es: 'Publicada en ambas tiendas, Google Play y App Store, desde una sola base de código.' },
    { en: 'Entries are stored on device and synced, so a journal never depends on having signal to be written.', es: 'Las entradas se guardan en el dispositivo y se sincronizan, así que escribir en el diario nunca depende de tener señal.' },
  ],
  architecture: {
    en: 'Flutter with Clean Architecture and BLoC for state, sharing domain and data layers across Android, iOS and the companion web build.',
    es: 'Flutter con Clean Architecture y BLoC para el estado, compartiendo las capas de dominio y datos entre Android, iOS y la web acompañante.',
  },
  highlights: [
    { en: 'Journal content treated as sensitive: stored locally and transmitted only over TLS.', es: 'El contenido del diario se trata como sensible: se guarda en local y solo viaja sobre TLS.' },
    { en: 'Interface built to reduce friction at the moment of writing: wide spacing, soft transitions, no visual noise.', es: 'Interfaz construida para reducir fricción en el momento de escribir: espacios amplios, transiciones suaves, sin ruido visual.' },
  ],
  isOnPlayStore: true,
  isLive: true,
  webUrl: 'https://www.noumi.mx/inicio',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=mx.noumi.app',
  appStoreUrl: 'https://apps.apple.com/mx/app/noumi/id6744339024',
  technologyUsed: 'Flutter · Clean Architecture · BLoC',
};

const LULUNET_VENTAS: ProjectSeed = {
  id: 'lulunet-ventas',
  title: 'Lulunet Ventas',
  platform: 'Android',
  category: { en: 'Field sales', es: 'Venta en campo' },
  primaryColor: '#EDFF00',
  navTitleColor: '#000000',
  navSelectedTitleColor: '#EDFF00',
  appLogoColor: '#000000',
  image: AssetPath.lulunetCover,
  coverUrl: AssetPath.lulunetHero,
  projectAssets: [AssetPath.lulunetFlow, AssetPath.lulunetSteps, AssetPath.lulunetSales2],
  portfolioDescription: {
    en: 'The tool internet sales reps use to close a contract on the doorstep. Published on Google Play.',
    es: 'La herramienta con la que los vendedores de internet cierran un contrato en la puerta del cliente. Publicada en Google Play.',
  },
  problem: {
    en: 'A field sale closes in the minutes the customer is willing to stand at the door. Paper contracts meant a second visit to collect data, and every second visit is a sale that may not happen.',
    es: 'Una venta en campo se cierra en los minutos que el cliente está dispuesto a quedarse en la puerta. El contrato en papel obligaba a una segunda visita para recabar datos, y cada segunda visita es una venta que puede no ocurrir.',
  },
  impact: [
    { en: 'Published on Google Play and used in the street, outdoors, under direct sun.', es: 'Publicada en Google Play y usada en la calle, a la intemperie y bajo sol directo.' },
    { en: 'The contract is completed in a single visit instead of requiring a return trip.', es: 'El contrato se completa en una sola visita en lugar de exigir un segundo viaje.' },
  ],
  architecture: {
    en: 'Flutter with Clean Architecture and BLoC, on a serverless AWS backend (Lambda and S3) with MongoDB. The flow is step by step: each screen asks for one thing and validates it before moving on, because a form that fails at the end loses the sale.',
    es: 'Flutter con Clean Architecture y BLoC, sobre un backend serverless en AWS (Lambda y S3) con MongoDB. El flujo es paso a paso: cada pantalla pide una cosa y la valida antes de avanzar, porque un formulario que falla al final pierde la venta.',
  },
  highlights: [
    { en: 'Designed for daylight readability: high contrast and large touch targets.', es: 'Diseñada para leerse a plena luz: alto contraste y objetivos táctiles grandes.' },
    { en: 'Immediate feedback on every action, so the rep never wonders whether it registered.', es: 'Respuesta inmediata en cada acción, para que el vendedor nunca dude de si quedó registrada.' },
  ],
  isOnPlayStore: true,
  playStoreUrl:
    'https://play.google.com/store/apps/details?id=mx.lulunet.sales.app&hl=es',
  technologyUsed: 'Flutter · BLoC · AWS Lambda · S3 · MongoDB',
};

const ARSE_POLIZAS_JURIDICAS: ProjectSeed = {
  id: 'arse-polizas-juridicas',
  title: 'ARSE',
  subtitle: {
    en: 'Lease contracts, policies and promissory notes, generated instead of copied.',
    es: 'Contratos, pólizas y pagarés de arrendamiento que se generan, no que se copian.',
  },
  platform: 'Web · Flutter + Angular',
  category: { en: 'Legal tech · SaaS', es: 'Legal tech · SaaS' },
  designer: 'Daniel León',
  primaryColor: '#0F273D',
  navTitleColor: '#0F273D',
  navSelectedTitleColor: '#2B5590',
  appLogoColor: '#0F273D',
  image: AssetPath.arseCover,
  coverUrl: AssetPath.arseHero,
  projectAssets: [AssetPath.arse1, AssetPath.arse5, AssetPath.arse2, AssetPath.arse4, AssetPath.arse3],
  portfolioDescription: {
    en: 'Full-stack system for ARSE, a lease-insurance firm: one case file generates the contract, the policy, the promissory notes, the receipt, the background report, the photo annex and the handover certificate.',
    es: 'Sistema full stack para ARSE, firma de pólizas jurídicas de arrendamiento: un solo expediente genera el contrato, la póliza, los pagarés, el recibo, el dictamen, el anexo de imágenes y el acta de entrega.',
  },
  problem: {
    en: 'Every policy was written by opening a previous contract, editing it by hand and saving it under a new name. Clauses drifted between copies, legally required bold text got lost, and finding which version a client actually signed meant opening folders one by one.',
    es: 'Cada póliza se redactaba abriendo un contrato anterior, editándolo a mano y guardándolo con otro nombre. Las cláusulas se desviaban entre copias, las negritas que exige el formato se perdían y averiguar qué versión firmó un cliente implicaba abrir carpetas una por una.',
  },
  impact: [
    { en: 'Data is captured once and feeds 7 documents, generated as PDF directly in the browser.', es: 'Los datos se capturan una vez y alimentan 7 documentos, generados en PDF directamente en el navegador.' },
    { en: 'Eliminated the document-by-document manual process the firm had been running on.', es: 'Eliminó el proceso manual documento por documento con el que venía operando la firma.' },
    { en: 'Every action on a contract is logged with user and time, and each user only sees what their role allows.', es: 'Cada acción sobre un contrato queda registrada con usuario y hora, y cada usuario solo ve lo que su rol le permite.' },
    { en: 'Migrated from Flutter Web to Angular without breaking saved links, backed by 54 unit tests that check output parity with the previous version.', es: 'Migrado de Flutter Web a Angular sin romper los enlaces guardados, respaldado por 54 pruebas unitarias que verifican que la salida sea idéntica a la versión anterior.' },
  ],
  architecture: {
    en: 'Angular with Clean Architecture per feature (domain → data → application → presentation), signal-based stores and repositories injected as DI tokens, so the UI can run against mocks. It talks to a versioned REST API (/api/v1) in Node.js and Express over MySQL, with documents in S3-compatible storage. Dev and prod are separate environments behind Nginx on DigitalOcean.',
    es: 'Angular con Clean Architecture por módulo (domain → data → application → presentation), stores con signals y repositorios inyectados como tokens de DI, de modo que la interfaz puede correr contra mocks. Consume una API REST versionada (/api/v1) en Node.js y Express sobre MySQL, con los documentos en almacenamiento compatible con S3. Dev y prod son entornos separados detrás de Nginx en DigitalOcean.',
  },
  highlights: [
    { en: 'Rich-text clause editor with {{variables}} and mandatory bold fragments that survive any edit, covered by stress tests.', es: 'Editor de cláusulas con {{variables}} y negritas obligatorias que sobreviven a cualquier edición, cubiertas por pruebas de estrés.' },
    { en: 'Three contract templates (condominium, standalone, commercial) plus policy and background-check templates.', es: 'Tres plantillas de contrato (condominio, sin condominio, local) más las de póliza y dictamen de investigación.' },
    { en: 'Admin, editor and read-only roles enforced by route guards; OTP password recovery and email reminders through Resend.', es: 'Roles de administrador, editor y solo lectura aplicados con guards; recuperación de contraseña por OTP y recordatorios por correo con Resend.' },
    { en: 'Scheduled jobs with node-cron, Helmet and bcrypt on the API, and a deploy script that backs up the live build before every release.', es: 'Tareas programadas con node-cron, Helmet y bcrypt en la API, y un script de despliegue que respalda la versión activa antes de cada publicación.' },
  ],
  technologyUsed: 'Angular · Flutter · TypeScript · Tailwind CSS · Node.js · Express · MySQL · S3 · Nginx · DigitalOcean',
};

const AUTOCARE: ProjectSeed = {
  id: 'autocare',
  title: 'AutoCare · Voltra',
  subtitle: {
    en: 'The digital logbook of your car, with an AI assistant that knows it.',
    es: 'El expediente digital de tu auto, con un asistente de IA que lo conoce.',
  },
  platform: 'iOS / Android / Web',
  category: { en: 'Mobile · Full stack · AI', es: 'Móvil · Full stack · IA' },
  designer: 'Daniel León',
  primaryColor: '#0B111C',
  navTitleColor: '#0B111C',
  navSelectedTitleColor: '#FF8A3D',
  appLogoColor: '#0B111C',
  image: AssetPath.autocareCover,
  coverUrl: AssetPath.autocareHero,
  projectAssets: [AssetPath.autocare1, AssetPath.autocare2, AssetPath.autocare3, AssetPath.autocare4],
  portfolioDescription: {
    en: 'Product built end to end: a Flutter app and a TypeScript API that keep every service, expense, reminder and document of a vehicle, plus an AI assistant that answers questions about it.',
    es: 'Producto construido de punta a punta: una app en Flutter y una API en TypeScript que guardan cada servicio, gasto, recordatorio y documento de un vehículo, más un asistente de IA que responde dudas sobre él.',
  },
  problem: {
    en: 'A car\'s history lives in glovebox receipts, workshop stickers and memory. Owners forget when the oil is due, do not know how much the car really costs per kilometre and lose the documents they need when selling it or renewing insurance.',
    es: 'La historia de un auto vive en notas de la guantera, calcomanías del taller y la memoria del dueño. Se olvida cuándo toca el cambio de aceite, no se sabe cuánto cuesta realmente por kilómetro y los documentos se pierden justo cuando hay que venderlo o renovar el seguro.',
  },
  impact: [
    { en: 'One place for several vehicles: mileage, maintenance history, expenses, reminders and documents.', es: 'Un solo lugar para varios vehículos: kilometraje, historial de mantenimiento, gastos, recordatorios y documentos.' },
    { en: 'Vehicle health score computed from maintenance, reminders, documentation and history, with concrete suggestions to improve it.', es: 'Índice de salud del vehículo calculado con mantenimiento, recordatorios, documentación e historial, con sugerencias concretas para mejorarlo.' },
    { en: 'Cost of ownership by month, by category and per kilometre, with a monthly trend.', es: 'Costo de propiedad por mes, por categoría y por kilómetro, con tendencia mensual.' },
    { en: 'REST API with 74 routes across 12 modules, documented with Swagger.', es: 'API REST con 74 rutas en 12 módulos, documentada con Swagger.' },
  ],
  architecture: {
    en: 'Flutter app with Clean Architecture, BLoC with freezed and formz, get_it for dependency injection, go_router with a four-tab shell and a dio client that refreshes tokens. The backend is Node.js with strict TypeScript, Express and Prisma over MySQL 8, organised by module (auth, vehicles, maintenance, expenses, reminders, documents, notifications, subscriptions, AI). The AI layer is provider-agnostic: OpenAI, Anthropic or Google behind one interface, with a mock provider for development.',
    es: 'App en Flutter con Clean Architecture, BLoC con freezed y formz, get_it para inyección de dependencias, go_router con un shell de cuatro pestañas y un cliente dio que renueva tokens. El backend es Node.js con TypeScript estricto, Express y Prisma sobre MySQL 8, organizado por módulos (auth, vehículos, mantenimiento, gastos, recordatorios, documentos, notificaciones, suscripciones, IA). La capa de IA no depende de un proveedor: OpenAI, Anthropic o Google detrás de una misma interfaz, con un proveedor mock para desarrollo.',
  },
  highlights: [
    { en: 'Own design system shipped as a separate package, with light and dark themes.', es: 'Design system propio publicado como paquete aparte, con tema claro y oscuro.' },
    { en: 'Spanish and English localization in its own package.', es: 'Localización en español e inglés en su propio paquete.' },
    { en: 'Environment variables validated with Zod at startup, optional BullMQ queues and Docker for local infrastructure.', es: 'Variables de entorno validadas con Zod al arrancar, colas opcionales con BullMQ y Docker para la infraestructura local.' },
    { en: 'Subscription plans built into the domain from day one.', es: 'Planes de suscripción integrados en el dominio desde el primer día.' },
  ],
  hasBeenReleased: false,
  technologyUsed: 'Flutter · BLoC · Node.js · TypeScript · Express · Prisma · MySQL · OpenAI / Anthropic / Gemini · Docker',
};

const LULUNET_SGR: ProjectSeed = {
  id: 'lulunet-sgr',
  title: 'Lulunet SGR',
  subtitle: {
    en: 'The internet of an entire building, managed from one panel.',
    es: 'El internet de todo un edificio, administrado desde un panel.',
  },
  platform: 'Web · Angular',
  category: { en: 'Admin portal · Telecom', es: 'Portal de administración · Telecom' },
  designer: 'Daniel León',
  primaryColor: '#0C0D0B',
  navTitleColor: '#0C0D0B',
  navSelectedTitleColor: '#7A8700',
  appLogoColor: '#0C0D0B',
  image: AssetPath.sgrCover,
  coverUrl: AssetPath.sgrHero,
  projectAssets: [AssetPath.sgr1, AssetPath.sgr2, AssetPath.sgr3],
  portfolioDescription: {
    en: 'Admin portal for buildings served by Lulunet: the building manager activates, recharges and deactivates the internet of each apartment, follows the network status and opens support tickets, all from one place.',
    es: 'Portal para los administradores de edificios con servicio Lulunet: activan, recargan y desactivan el internet de cada departamento, siguen el estado de la red y levantan tickets de soporte, todo desde un solo lugar.',
  },
  problem: {
    en: 'In apartment buildings and short-stay developments the internet of each unit is turned on and off as tenants come and go. Every change depended on asking Lulunet, and the manager had no view of which units were active, which were about to expire or which equipment was offline.',
    es: 'En edificios y desarrollos de estancias cortas el internet de cada departamento se enciende y se apaga según entran y salen los inquilinos. Cada cambio dependía de pedírselo a Lulunet, y el administrador no veía qué departamentos estaban activos, cuáles estaban por vencer ni qué equipo estaba desconectado.',
  },
  impact: [
    { en: 'The building manager activates, recharges or deactivates a unit on their own, with the package and duration of their choice.', es: 'El administrador activa, recarga o desactiva un departamento por su cuenta, con el paquete y la duración que elija.' },
    { en: 'Dashboard with active, expired and deactivated units, ONTs online, 7-day activity and live uptime per contract.', es: 'Tablero con departamentos activos, vencidos y desactivados, ONTs en línea, actividad de 7 días y tiempo activo en vivo por contrato.' },
    { en: 'Every action is logged with user, date, result and technical detail, so any change can be audited.', es: 'Cada acción queda registrada con usuario, fecha, resultado y detalle técnico, así que cualquier cambio se puede auditar.' },
    { en: 'Support tickets opened from the affected unit, with real-time chat with the Lulunet team.', es: 'Tickets de soporte levantados desde el departamento afectado, con chat en tiempo real con el equipo de Lulunet.' },
  ],
  architecture: {
    en: 'Angular SPA with Bootstrap and a dark theme, on Lulunet\'s serverless backend (AWS) with MongoDB. One screen brings together three systems: the admin API (authentication, tenants and contracts), NetSuite for customers and services, and the network CMS that reports the state of each ONT and OLT on the GPON network.',
    es: 'SPA en Angular con Bootstrap y tema oscuro, sobre el backend serverless de Lulunet (AWS) con MongoDB. Una sola pantalla reúne tres sistemas: la API de administración (autenticación, cuentas y contratos), NetSuite para clientes y servicios, y el CMS de red que reporta el estado de cada ONT y OLT de la red GPON.',
  },
  highlights: [
    { en: 'Roles per user: a read-only role can consult units, log and tickets without changing anything.', es: 'Roles por usuario: el rol de consulta ve departamentos, bitácora y tickets sin poder modificar nada.' },
    { en: 'Search by unit, NetSuite account or ONT serial, and filters by status, including units expiring within 48 hours.', es: 'Búsqueda por departamento, cuenta de NetSuite o serie de ONT, y filtros por estado, incluidos los que vencen en 48 horas.' },
    { en: 'Failures from external systems are shown in the log instead of being hidden, so support knows exactly what to retry.', es: 'Las fallas de los sistemas externos se muestran en la bitácora en lugar de ocultarse, para que soporte sepa exactamente qué reintentar.' },
  ],
  isLive: true,
  technologyUsed: 'Angular · TypeScript · Bootstrap · AWS · MongoDB · NetSuite · GPON / CMS',
};

/**
 * Catálogo completo.
 *
 * Se retiraron tres entradas (portal de clientes Lulunet y las dos landings):
 * no tenían capturas propias ni un resultado que mostrar, y tres tarjetas de
 * relleno restan más de lo que suma un número mayor de proyectos.
 */
const ALL_PROJECT_SEEDS: readonly ProjectSeed[] = [
  REFAC,
  ARSE_POLIZAS_JURIDICAS,
  LULUNET_SGR,
  AUTOCARE,
  BOSCH_INV,
  BOSCH_SS,
  BOSCH_CERT,
  LEANCEAF,
  LEANCEPREV,
  NOUMI,
  LULUNET_VENTAS,
];

/** Mismo orden que `Data.recentWorks`. */
const RECENT_WORK_SEEDS: readonly ProjectSeed[] = [
  REFAC,
  ARSE_POLIZAS_JURIDICAS,
  LULUNET_SGR,
  AUTOCARE,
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
