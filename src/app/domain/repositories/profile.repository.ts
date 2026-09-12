import {
  Certification,
  Experience,
  LanguageCode,
  NavItem,
  SocialLink,
} from '../entities';

/** Puerto con los datos del perfil: menú, redes, trayectoria y certificaciones. */
export abstract class ProfileRepository {
  abstract getMenuItems(language: LanguageCode): readonly NavItem[];
  abstract getSocialLinks(language: LanguageCode): readonly SocialLink[];
  abstract getExperience(language: LanguageCode): readonly Experience[];
  abstract getCertifications(language: LanguageCode): readonly Certification[];
  abstract getMobileTechnologies(): readonly string[];
  abstract getOtherTechnologies(): readonly string[];
  abstract getResume(): { readonly path: string; readonly fileName: string };
}
