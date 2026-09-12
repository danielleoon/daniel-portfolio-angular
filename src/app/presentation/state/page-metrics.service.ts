import { Injectable, computed, inject } from '@angular/core';
import { ViewportService } from '../../core/layout/viewport.service';

/**
 * Medidas compartidas por las páginas interiores (Sobre mí, Experiencia,
 * Contacto, Política de privacidad…).
 *
 * El diseño original las define como fracciones del viewport, así que se
 * calculan aquí una sola vez en lugar de repetirlas en cada página.
 */
@Injectable({ providedIn: 'root' })
export class PageMetricsService {
  private readonly viewport = inject(ViewportService);

  /** Ancho del área de contenido: 75 % en escritorio, 80 % en pantallas chicas. */
  readonly contentWidth = computed(() =>
    this.viewport.responsive({
      xs: this.viewport.assignWidth(0.8),
      lg: this.viewport.assignWidth(0.75),
      sm: this.viewport.assignWidth(0.8),
    }),
  );

  readonly paddingLeft = computed(() =>
    this.viewport.responsive({
      xs: this.viewport.assignWidth(0.1),
      lg: this.viewport.assignWidth(0.15),
    }),
  );

  readonly paddingRight = computed(() => this.viewport.assignWidth(0.1));

  readonly paddingTop = computed(() => this.viewport.assignHeight(0.15));

  /** Ancho de los párrafos largos dentro del área de contenido. */
  readonly bodyWidth = computed(() =>
    this.viewport.responsive({
      xs: this.viewport.assignWidth(0.75),
      lg: this.viewport.assignWidth(0.5),
    }),
  );

  /** `CustomSpacer(heightFactor: f)`. */
  spacer(factor: number): number {
    return this.viewport.assignHeight(factor);
  }
}
