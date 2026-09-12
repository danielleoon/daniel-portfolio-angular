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
    en: 'A marketplace for collision auto parts that I designed and built end to end, on my own: public site, seller panel, admin panel, API, database and production infrastructure.',
    es: 'Marketplace de autopartes de colisión que diseñé y construí de extremo a extremo, yo solo: sitio público, panel de vendedor, panel de administración, API, base de datos e infraestructura de producción.',
  },
  problem: {
    en: 'Buying a collision part means calling yard after yard: no comparable prices, no stock visibility and no guarantee the part arrives as described. The money moves before anyone has seen the piece.',
    es: 'Comprar una pieza de colisión significa llamar a yonke tras yonke: sin precios comparables, sin saber qué hay en existencia y sin garantía de que la pieza llegue como la describieron. El dinero se mueve antes de que nadie haya visto la refacción.',
  },
  impact: [
    { en: '14 functional modules in production scope, from catalog to dispute handling.', es: '14 módulos funcionales, del catálogo a la gestión de disputas.' },
    { en: 'Payments held in escrow and released only after delivery, so neither side carries the risk alone.', es: 'Pagos retenidos en garantía que se liberan solo tras la entrega, para que ninguna de las dos partes cargue sola con el riesgo.' },
    { en: 'Separate DEV and PROD environments with deployment automated through GitHub Actions.', es: 'Entornos DEV y PROD separados, con despliegue automatizado por GitHub Actions.' },
  ],
  architecture: {
    en: 'React single-page app against a versioned REST API (/api/v1) on Node.js and Express, with MySQL for persistence. The API is versioned from day one so the web client and a future mobile client can evolve without breaking each other.',
    es: 'Aplicación React contra una API REST versionada (/api/v1) sobre Node.js y Express, con MySQL como persistencia. La API nace versionada para que el cliente web y un futuro cliente móvil puedan evolucionar sin romperse entre sí.',
  },
  highlights: [
    { en: 'Bearer Token authentication with roles separating buyer, seller and administrator.', es: 'Autenticación por Bearer Token con roles que separan comprador, vendedor y administrador.' },
    { en: 'Escrow payment flow with post-delivery release, refunds and fraud prevention.', es: 'Flujo de pago en garantía con liberación tras la entrega, reembolsos y prevención de fraude.' },
    { en: 'Buyer-seller chat so the negotiation stays inside the platform and on record.', es: 'Chat entre comprador y vendedor para que la negociación quede dentro de la plataforma y registrada.' },
    { en: 'DigitalOcean droplet with Nginx as reverse proxy, PM2 for process management and Spaces for object storage.', es: 'Droplet en DigitalOcean con Nginx como proxy inverso, PM2 para gestión de procesos y Spaces como almacenamiento de objetos.' },
  ],
  isLive: true,
  webUrl: 'https://refac.mx',
  technologyUsed: 'React · Node.js · Express · MySQL · DigitalOcean',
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
  projectAssets: [AssetPath.leanceaf1, AssetPath.leanceaf2, AssetPath.leanceaf3],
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
  projectAssets: [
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
  image: AssetPath.noumi1,
  projectAssets: [AssetPath.noumi2],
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
  image: AssetPath.lulunetSales1,
  projectAssets: [AssetPath.lulunetSales2],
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
    en: 'Flutter with Clean Architecture and a step-by-step flow: each screen asks for one thing and validates it before moving on, because a form that fails at the end loses the sale.',
    es: 'Flutter con Clean Architecture y un flujo paso a paso: cada pantalla pide una cosa y la valida antes de avanzar, porque un formulario que falla al final pierde la venta.',
  },
  highlights: [
    { en: 'Designed for daylight readability: high contrast and large touch targets.', es: 'Diseñada para leerse a plena luz: alto contraste y objetivos táctiles grandes.' },
    { en: 'Immediate feedback on every action, so the rep never wonders whether it registered.', es: 'Respuesta inmediata en cada acción, para que el vendedor nunca dude de si quedó registrada.' },
  ],
  isOnPlayStore: true,
  playStoreUrl:
    'https://play.google.com/store/apps/details?id=mx.lulunet.sales.app&hl=es',
  technologyUsed: 'Flutter · Clean Architecture',
};

const ARSE_POLIZAS_JURIDICAS: ProjectSeed = {
  id: 'arse-polizas-juridicas',
  title: {
    en: 'Contract Automation System',
    es: 'Automatización de Contratos',
  },
  platform: 'Web + Android / iOS',
  category: { en: 'Legal document SaaS', es: 'SaaS legal documental' },
  primaryColor: '#0F172A',
  navTitleColor: '#0F172A',
  navSelectedTitleColor: '#0F172A',
  appLogoColor: '#0F172A',
  image: AssetPath.works,
  projectAssets: [],
  portfolioDescription: {
    en: 'Full-stack system for a legal insurance firm that generates and manages contracts and legal policies, replacing a process done document by document.',
    es: 'Sistema full stack para una firma de seguros jurídicos que genera y gestiona contratos y pólizas, sustituyendo un proceso que se hacía documento por documento.',
  },
  problem: {
    en: 'Every policy was written by opening a previous contract, editing it by hand and saving it under a new name. Clauses drifted between copies, and finding which version a client actually signed meant opening folders one by one.',
    es: 'Cada póliza se redactaba abriendo un contrato anterior, editándolo a mano y guardándolo con otro nombre. Las cláusulas se desviaban entre copias, y averiguar qué versión firmó realmente un cliente implicaba abrir carpetas una por una.',
  },
  impact: [
    { en: 'Eliminated the document-by-document manual process the firm had been running on.', es: 'Eliminó el proceso manual documento por documento con el que venía operando la firma.' },
    { en: 'Every contract is generated from the same versioned template, so clauses stop drifting between copies.', es: 'Cada contrato se genera desde la misma plantilla versionada, así las cláusulas dejan de desviarse entre copias.' },
  ],
  architecture: {
    en: 'Two interfaces over one shared Node.js backend: a Flutter app for the field and an Angular panel for the office. I designed the SQL data model so a contract, its version and its signatory are separate entities rather than a file with a name.',
    es: 'Dos interfaces sobre un mismo backend en Node.js: una app Flutter para campo y un panel Angular para oficina. Diseñé el modelo de datos en SQL para que un contrato, su versión y su firmante sean entidades separadas y no un archivo con un nombre.',
  },
  highlights: [
    { en: 'Documents stored in S3-compatible object storage, kept out of the database and served through signed access.', es: 'Documentos en almacenamiento de objetos compatible con S3, fuera de la base de datos y servidos mediante acceso firmado.' },
    { en: 'One backend serving two very different clients without duplicating business rules.', es: 'Un solo backend sirviendo a dos clientes muy distintos sin duplicar las reglas de negocio.' },
    { en: 'Infrastructure on DigitalOcean, provisioned and deployed by me.', es: 'Infraestructura en DigitalOcean, aprovisionada y desplegada por mí.' },
  ],
  technologyUsed: 'Flutter · Angular · Node.js · SQL · DigitalOcean',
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
  BOSCH_INV,
  BOSCH_SS,
  BOSCH_CERT,
  LEANCEAF,
  LEANCEPREV,
  NOUMI,
  LULUNET_VENTAS,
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
