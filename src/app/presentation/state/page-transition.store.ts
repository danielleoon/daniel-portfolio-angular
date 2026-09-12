import { Injectable, signal } from '@angular/core';

/**
 * Sustituye a los `NavigationArguments` de Flutter.
 *
 * Distingue la primera carga (la Home muestra su animación de bienvenida) de
 * las navegaciones internas (la página entra con el barrido del `LoadingSlider`).
 */
@Injectable({ providedIn: 'root' })
export class PageTransitionStore {
  private readonly navigated = signal(false);

  /** `true` en cuanto el visitante navega dentro de la app. */
  readonly hasNavigated = this.navigated.asReadonly();

  markNavigated(): void {
    this.navigated.set(true);
  }
}
