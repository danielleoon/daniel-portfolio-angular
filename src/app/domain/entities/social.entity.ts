/** Iconos disponibles para redes sociales (se renderizan como SVG inline). */
export type SocialIcon = 'github' | 'linkedin' | 'twitter' | 'instagram' | 'telegram';

export interface SocialLink {
  readonly name: string;
  readonly icon: SocialIcon;
  readonly url: string;
}
