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
  logo: `${IMAGE_DIR}/danielLogo.webp`,
  profile: `${IMAGE_DIR}/danielProfile.webp`,
  dev: `${IMAGE_DIR}/danielTitulo.webp`,
  works: `${IMAGE_DIR}/works.png`,
  circle: `${IMAGE_DIR}/circle.webp`,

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
  refacCover: `${PROJECTS_DIR}/refac/refac_cover.webp`,
  refacApp: `${PROJECTS_DIR}/refac/refac_app.webp`,
  refacWeb: `${PROJECTS_DIR}/refac/refac_web.webp`,
  refacEcosystem: `${PROJECTS_DIR}/refac/refac_ecosystem.webp`,
  refacHow: `${PROJECTS_DIR}/refac/refac_how.webp`,
  refac3d: `${PROJECTS_DIR}/refac/refac_3d.webp`,
  refacTrust: `${PROJECTS_DIR}/refac/refac_trust.webp`,
  refacPromo: `${PROJECTS_DIR}/refac/refac_promo.webp`,

  // Bosch Inventory
  boschInvCover: `${PROJECTS_DIR}/BOSCH_INV/BOSCH_INV_COVER.webp`,
  boschInv1: `${PROJECTS_DIR}/BOSCH_INV/BOSCH_INV_1.webp`,
  boschInv2: `${PROJECTS_DIR}/BOSCH_INV/BOSCH_INV_2.webp`,
  boschInv3: `${PROJECTS_DIR}/BOSCH_INV/BOSCH_INV_3.webp`,

  // Bosch Smart Screens
  boschSsCover: `${PROJECTS_DIR}/BOSCH_SS/BOSCH_SS_COVER.webp`,
  boschSs1: `${PROJECTS_DIR}/BOSCH_SS/BOSCH_SS_1.webp`,
  boschSs2: `${PROJECTS_DIR}/BOSCH_SS/BOSCH_SS_2.webp`,
  boschSs3: `${PROJECTS_DIR}/BOSCH_SS/BOSCH_SS_3.webp`,

  // Bosch Certifications
  boschCertCover: `${PROJECTS_DIR}/BOSCH_CERT/BOSCH_CERT_COVER.webp`,
  boschCert1: `${PROJECTS_DIR}/BOSCH_CERT/BOSCH_CERT_1.webp`,
  boschCert2: `${PROJECTS_DIR}/BOSCH_CERT/BOSCH_CERT_2.webp`,
  boschCert3: `${PROJECTS_DIR}/BOSCH_CERT/BOSCH_CERT_3.webp`,

  // LeanCe AF
  leanceafCover: `${PROJECTS_DIR}/LEANCEAF/leanceaf_cover.webp`,
  leanceafCapture: `${PROJECTS_DIR}/LEANCEAF/leanceaf_capture.webp`,
  leanceafEvidence: `${PROJECTS_DIR}/LEANCEAF/leanceaf_evidence.webp`,
  leanceaf1: `${PROJECTS_DIR}/LEANCEAF/LeanCEAF_1.webp`,
  leanceaf2: `${PROJECTS_DIR}/LEANCEAF/LeanCEAF_2.webp`,
  leanceaf3: `${PROJECTS_DIR}/LEANCEAF/LeanCEAF_3.webp`,

  // LeanCe Previos
  leanceprevCover: `${PROJECTS_DIR}/LEANCEPREV/leanceprev_cover.webp`,
  leanceprevCapture: `${PROJECTS_DIR}/LEANCEPREV/leanceprev_capture.webp`,
  leanceprevList: `${PROJECTS_DIR}/LEANCEPREV/leanceprev_list.webp`,
  leanceprev1: `${PROJECTS_DIR}/LEANCEPREV/LEANCEPREV_1.webp`,
  leanceprev2: `${PROJECTS_DIR}/LEANCEPREV/LEANCEPREV_2.webp`,
  leanceprev3: `${PROJECTS_DIR}/LEANCEPREV/LEANCEPREV_3.webp`,
  leanceprev4: `${PROJECTS_DIR}/LEANCEPREV/LEANCEPREV_4.webp`,

  // Noumi
  noumiCover: `${PROJECTS_DIR}/noumi/noumi_cover.webp`,
  noumiApp: `${PROJECTS_DIR}/noumi/noumi_app.webp`,
  noumiJourney: `${PROJECTS_DIR}/noumi/noumi_journey.webp`,
  noumi1: `${PROJECTS_DIR}/noumi/noumi_1.webp`,
  noumi2: `${PROJECTS_DIR}/noumi/noumi_2.webp`,

  // Lulunet Ventas
  lulunetCover: `${PROJECTS_DIR}/lulunet_sales/lulunet_cover.webp`,
  lulunetFlow: `${PROJECTS_DIR}/lulunet_sales/lulunet_flow.webp`,
  lulunetSteps: `${PROJECTS_DIR}/lulunet_sales/lulunet_steps.webp`,
  lulunetSales1: `${PROJECTS_DIR}/lulunet_sales/lulunet_sales_1.webp`,
  lulunetSales2: `${PROJECTS_DIR}/lulunet_sales/lulunet_sales_2.webp`,

  // Portadas de la cabecera del detalle: dejan libre el centro para el título.
  refacHero: `${PROJECTS_DIR}/refac/refac_hero.webp`,
  arseHero: `${PROJECTS_DIR}/arse/ARSE_HERO.webp`,
  noumiHero: `${PROJECTS_DIR}/noumi/noumi_hero.webp`,
  lulunetHero: `${PROJECTS_DIR}/lulunet_sales/lulunet_hero.webp`,
  leanceafHero: `${PROJECTS_DIR}/LEANCEAF/leanceaf_hero.webp`,
  leanceprevHero: `${PROJECTS_DIR}/LEANCEPREV/leanceprev_hero.webp`,
  autocareHero: `${PROJECTS_DIR}/autocare/autocare_hero.webp`,

  // ARSE
  arseCover: `${PROJECTS_DIR}/arse/ARSE_COVER.webp`,
  arse1: `${PROJECTS_DIR}/arse/ARSE_1.webp`,
  arse2: `${PROJECTS_DIR}/arse/ARSE_2.webp`,
  arse3: `${PROJECTS_DIR}/arse/ARSE_3.webp`,
  arse4: `${PROJECTS_DIR}/arse/ARSE_4.webp`,
  arse5: `${PROJECTS_DIR}/arse/ARSE_5.webp`,

  // AutoCare (Voltra)
  autocareCover: `${PROJECTS_DIR}/autocare/autocare_cover.webp`,
  // SGR · portal de administradores de edificios (Lulunet). Capturas con datos ficticios.
  sgrCover: `${PROJECTS_DIR}/sgr/sgr_cover.webp`,
  sgrHero: `${PROJECTS_DIR}/sgr/sgr_hero.webp`,
  sgr1: `${PROJECTS_DIR}/sgr/sgr_1.webp`,
  sgr2: `${PROJECTS_DIR}/sgr/sgr_2.webp`,
  sgr3: `${PROJECTS_DIR}/sgr/sgr_3.webp`,
  autocare1: `${PROJECTS_DIR}/autocare/autocare_1.webp`,
  autocare2: `${PROJECTS_DIR}/autocare/autocare_2.webp`,
  autocare3: `${PROJECTS_DIR}/autocare/autocare_3.webp`,
  autocare4: `${PROJECTS_DIR}/autocare/autocare_4.webp`,

  // Login catalog
  loginCatalogCover: `${PROJECTS_DIR}/login_catalog/login_catalog_cover.jpg`,

  // Documentos
  resume: `${DOCS_DIR}/Resume_Jose_Daniel_Leon_Sanchez_2026.pdf`,
  resumeEs: `${DOCS_DIR}/CV_Jose_Daniel_Leon_Sanchez_2026.pdf`,
} as const;

export const ResumeFileName = 'Resume_Jose_Daniel_Leon_Sanchez_2026.pdf';
export const ResumeFileNameEs = 'CV_Jose_Daniel_Leon_Sanchez_2026.pdf';
