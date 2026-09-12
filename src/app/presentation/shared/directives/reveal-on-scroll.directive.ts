import {
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

/**
 * Equivalente al `VisibilityDetector` de Flutter: dispara una sola vez cuando el
 * elemento supera el porcentaje de visibilidad indicado.
 *
 * Expone `visible` como signal para que la plantilla arranque las animaciones,
 * y emite `revealed` para los casos en los que el componente necesite reaccionar.
 */
@Directive({
  selector: '[appRevealOnScroll]',
  exportAs: 'reveal',
})
export class RevealOnScrollDirective {
  /** Fracción visible mínima (0-1). El original usa 0.18 y 0.10. */
  readonly threshold = input(0.18, { alias: 'appRevealOnScroll' });
  /** Si es `true`, se considera visible de inmediato (layout compacto). */
  readonly immediate = input(false);

  readonly revealed = output<void>();

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  private readonly state = signal(false);

  readonly visible = this.state.asReadonly();

  constructor() {
    // Se resuelve en el constructor para no perder elementos que ya están en
    // pantalla durante el primer pintado.
    queueMicrotask(() => this.observe());
  }

  private observe(): void {
    if (this.immediate()) {
      this.reveal();
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      this.reveal();
      return;
    }

    const threshold = this.threshold();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio >= threshold || entry.intersectionRatio >= 0.99) {
            this.reveal();
            observer.disconnect();
          }
        }
      },
      { threshold: [0, threshold, 0.99] },
    );

    observer.observe(this.host.nativeElement);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }

  private reveal(): void {
    if (this.state()) {
      return;
    }

    this.state.set(true);
    this.revealed.emit();
  }
}
