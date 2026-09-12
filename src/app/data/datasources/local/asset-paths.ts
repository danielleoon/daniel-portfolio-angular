/**
 * Rutas de los assets estáticos. Espejo de `ImagePath` / `DocumentPath`.
 * Los archivos viven en `public/assets`, por lo que el navegador los resuelve
 * contra el `<base href>` de la app (importante para GitHub Pages).
 */
const IMAGE_DIR = 'assets/images';
const PROJECTS_DIR = 'assets/images/projects';
const SCREENSHOTS_DIR = 'assets/screenshots';
const DOCS_DIR = 'assets/docs';

export const AssetPath = {
  imageDir: IMAGE_DIR,
  projectsDir: PROJECTS_DIR,
  screenshotsDir: SCREENSHOTS_DIR,

  // Identidad
  logo: `${IMAGE_DIR}/danielLogo.png`,
  profile: `${IMAGE_DIR}/danielProfile.png`,
  dev: `${IMAGE_DIR}/danielTitulo.jpg`,
  works: `${IMAGE_DIR}/works.png`,
  circle: `${IMAGE_DIR}/circle.png`,

  // Flechas
  arrowRight: `${IMAGE_DIR}/right-arrow.png`,
  arrowDown: `${IMAGE_DIR}/down-arrow.png`,
  arrowDown2: `${IMAGE_DIR}/down-arrow-2.png`,
  arrowUp: `${IMAGE_DIR}/up-arrow.png`,
  arrowDownIos: `${IMAGE_DIR}/ios-down-arrow.png`,
  googlePlay: `${IMAGE_DIR}/google_play.png`,

  // Logos de empresas del hero
  boschLogo: `${IMAGE_DIR}/bosch_logo.png`,
  siemensLogo: `${IMAGE_DIR}/siemens_logo.png`,
  leanceLogo: `${IMAGE_DIR}/leance_logo.png`,
  ientcLogo: `${IMAGE_DIR}/ientc_logo.png`,

  // Certificaciones
  cmuMastersCert: `${IMAGE_DIR}/cmu_cert.png`,
  associateAndroidDev: `${IMAGE_DIR}/associate_android_dev.png`,
  cloudDeveloperCert: `${IMAGE_DIR}/cloud_developer_cert.png`,
  dataScienceCert: `${IMAGE_DIR}/data_science_cert.png`,
  androidBasicsCert: `${IMAGE_DIR}/android_basics_cert.png`,

  // Refac
  refacCover: `${PROJECTS_DIR}/refac/REFAC_COVER.png`,
  refac1: `${PROJECTS_DIR}/refac/REFAC_1.png`,
  refac2: `${PROJECTS_DIR}/refac/REFAC_2.png`,
  refac3: `${PROJECTS_DIR}/refac/REFAC_3.png`,
  refac4: `${PROJECTS_DIR}/refac/REFAC_4.png`,

  // Bosch Inventory
  boschInvCover: `${PROJECTS_DIR}/BOSCH_INV/BOSCH_INV_COVER.png`,
  boschInv1: `${PROJECTS_DIR}/BOSCH_INV/BOSCH_INV_1.png`,
  boschInv2: `${PROJECTS_DIR}/BOSCH_INV/BOSCH_INV_2.png`,
  boschInv3: `${PROJECTS_DIR}/BOSCH_INV/BOSCH_INV_3.png`,

  // Bosch Smart Screens
  boschSsCover: `${PROJECTS_DIR}/BOSCH_SS/BOSCH_SS_COVER.png`,
  boschSs1: `${PROJECTS_DIR}/BOSCH_SS/BOSCH_SS_1.png`,
  boschSs2: `${PROJECTS_DIR}/BOSCH_SS/BOSCH_SS_2.png`,
  boschSs3: `${PROJECTS_DIR}/BOSCH_SS/BOSCH_SS_3.png`,

  // Bosch Certifications
  boschCertCover: `${PROJECTS_DIR}/BOSCH_CERT/BOSCH_CERT_COVER.png`,
  boschCert1: `${PROJECTS_DIR}/BOSCH_CERT/BOSCH_CERT_1.png`,
  boschCert2: `${PROJECTS_DIR}/BOSCH_CERT/BOSCH_CERT_2.png`,
  boschCert3: `${PROJECTS_DIR}/BOSCH_CERT/BOSCH_CERT_3.png`,

  // LeanCe AF
  leanceafCover: `${PROJECTS_DIR}/LEANCEAF/LEANCEAF_COVER.png`,
  leanceaf1: `${PROJECTS_DIR}/LEANCEAF/LeanCEAF_1.png`,
  leanceaf2: `${PROJECTS_DIR}/LEANCEAF/LeanCEAF_2.png`,
  leanceaf3: `${PROJECTS_DIR}/LEANCEAF/LeanCEAF_3.png`,

  // LeanCe Previos
  leanceprevCover: `${PROJECTS_DIR}/LEANCEPREV/LEANCEPREV_COVER.png`,
  leanceprev1: `${PROJECTS_DIR}/LEANCEPREV/LEANCEPREV_1.png`,
  leanceprev2: `${PROJECTS_DIR}/LEANCEPREV/LEANCEPREV_2.png`,
  leanceprev3: `${PROJECTS_DIR}/LEANCEPREV/LEANCEPREV_3.png`,
  leanceprev4: `${PROJECTS_DIR}/LEANCEPREV/LEANCEPREV_4.png`,

  // Noumi
  noumi1: `${PROJECTS_DIR}/noumi/noumi_1.png`,
  noumi2: `${PROJECTS_DIR}/noumi/noumi_2.png`,

  // Lulunet Ventas
  lulunetSales1: `${PROJECTS_DIR}/lulunet_sales/lulunet_sales_1.png`,
  lulunetSales2: `${PROJECTS_DIR}/lulunet_sales/lulunet_sales_2.png`,

  // Login catalog
  loginCatalogCover: `${PROJECTS_DIR}/login_catalog/login_catalog_cover.jpg`,

  // Documentos
  resume: `${DOCS_DIR}/Resume_Jose_Daniel_Leon_Sanchez_2026.pdf`,
} as const;

export const ResumeFileName = 'Resume_Jose_Daniel_Leon_Sanchez_2026.pdf';
