import {
  Certification,
  Experience,
  LanguageCode,
  LegalSection,
  NavItem,
  SocialLink,
  TechnologyGroup,
} from '../entities';

/** Puerto con los datos del perfil: menú, redes, trayectoria y certificaciones. */
export abstract class ProfileRepository {
  abstract getMenuItems(language: LanguageCode): readonly NavItem[];
  abstract getSocialLinks(language: LanguageCode): readonly SocialLink[];
  abstract getExperience(language: LanguageCode): readonly Experience[];
  abstract getCertifications(language: LanguageCode): readonly Certification[];
  abstract getTechnologyGroups(language: LanguageCode): readonly TechnologyGroup[];
  abstract getResume(language: LanguageCode): { readonly path: string; readonly fileName: string };
  abstract getPrivacyPolicy(language: LanguageCode): readonly LegalSection[];
}
