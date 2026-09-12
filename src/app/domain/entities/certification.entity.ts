/** Certificación mostrada en la página de certificaciones. */
export interface Certification {
  readonly title: string;
  readonly image: string;
  readonly imageSize: number;
  readonly url: string;
  readonly awardedBy: string;
}
