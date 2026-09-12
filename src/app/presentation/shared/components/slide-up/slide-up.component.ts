import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Curves } from '../../../../core/utils/animation';

/**
 * Port de `AnimatedPositionedText` / `AnimatedPositionedWidget`: el contenido
 * entra deslizándose desde abajo dentro de una caja que lo recorta.
 *
 * En Flutter ambos widgets eran `PositionedTransition` sobre un `RelativeRect`
 * que iba de `y = alto` a `y = 0`; aquí es un `translateY(100% → 0)` recortado
 * por `overflow: hidden`, que da el mismo resultado.
 */
@Component({
  selector: 'app-slide-up',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-playing]': 'play()',
    '[class.with-fade]': 'fade()',
    '[style.--slide-delay]': 'delay() + "ms"',
    '[style.--slide-duration]': 'duration() + "ms"',
    '[style.--slide-easing]': 'easing',
    '[style.--slide-box-height.px]': 'boxHeight()',
  },
  template: `
    <span class="clip">
      <span class="slide" #slide><ng-content /></span>
    </span>
  `,
  styleUrl: './slide-up.component.scss',
})
export class SlideUpComponent {
  readonly play = input(false);
  /** Retardo en ms, equivalente al `begin` del `Interval` de Flutter. */
  readonly delay = input(420);
  /** Duración en ms, equivalente a `(end - begin) * total`. */
  readonly duration = input(280);
  /** Añade el `FadeTransition` que acompaña al deslizamiento en algunos casos. */
  readonly fade = input(false);
  /**
   * Equivale al `factor` de `AnimatedPositionedText`: multiplica el alto de la
   * caja dejando el contenido arriba. El original lo usa para reservar espacio
   * extra bajo los párrafos, y ese hueco forma parte del diseño.
   */
  readonly heightFactor = input(1);

  protected readonly easing = Curves.fastOutSlowIn;

  private readonly slide = viewChild.required<ElementRef<HTMLElement>>('slide');
  private readonly contentHeight = signal(0);

  protected readonly boxHeight = computed(() => {
    const factor = this.heightFactor();
    const height = this.contentHeight();
    return factor > 1 && height > 0 ? height * factor : null;
  });

  constructor() {
    const destroyRef = inject(DestroyRef);

    effect((onCleanup) => {
      if (this.heightFactor() <= 1 || typeof ResizeObserver === 'undefined') {
        return;
      }

      const element = this.slide().nativeElement;
      const observer = new ResizeObserver(() => {
        this.contentHeight.set(element.offsetHeight);
      });
      observer.observe(element);
      onCleanup(() => observer.disconnect());
    });

    destroyRef.onDestroy(() => this.contentHeight.set(0));
  }
}
