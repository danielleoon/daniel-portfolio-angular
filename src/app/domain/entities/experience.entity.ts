/** Un puesto dentro de la trayectoria profesional. */
export interface Experience {
  readonly company: string;
  readonly companyUrl?: string;
  readonly position: string;
  readonly location: string;
  readonly duration: string;
  readonly roles: readonly string[];
}
