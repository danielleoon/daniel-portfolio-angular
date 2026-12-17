import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import { Durations, intervalTiming, toCssTiming } from '../../../../core/utils/animation';

/**
 * Port de `AnimatedTextSlideBoxTransition`.
 *
 * Secuencia original sobre un controller de 700 ms:
 *  · 0.00 → 0.35  crece una caja oscura del ancho del texto
 *  · 0.35 → 0.70  una caja del color de fondo la va tapando
 *  · 0.35 → 1.00  ambas cajas se desvanecen
 *  · 0.60 → 1.00  el texto entra deslizándose desde abajo
 *
 * Se reproduce con `scaleX` sobre las cajas y `translateY` sobre el texto, que
 * son propiedades compuestas y por tanto más suaves que animar el ancho.
 */
@Component({
  selector: 'app-slide-box-text',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-playing]': 'play()',
    '[style.--box-visible]': 'visibleTiming()',
    '[style.--box-cover]': 'coverTiming()',
    '[style.--box-fade]': 'fadeTiming()',
    '[style.--text-slide]': 'textTiming()',
    '[style.--box-color]': 'boxColor()',
    '[style.--cover-color]': 'coverColor()',
    '[style.max-width.px]': 'maxWidth()',
    '[class.is-underlined]': 'underline()',
  },
  template: `
    <span class="sizer" [style.text-align]="textAlign()">{{ text() }}</span>
    <span class="box box--visible" aria-hidden="true"></span>
    <span class="box box--cover" aria-hidden="true"></span>
    <span class="clip">
      <span class="slide" [style.text-align]="textAlign()">{{ text() }}</span>
    </span>
  `,
  styleUrl: './slide-box-text.component.scss',
})
export class SlideBoxTextComponent {
  readonly text = input.required<string>();
  /** Arranca la secuencia. Normalmente ligado a la entrada de la página. */
  readonly play = input(false);
  /** Ancho máximo antes de que el texto rompa línea (`width` en Flutter). */
  readonly maxWidth = input<number | null>(null);
  readonly boxColor = input('var(--c-letter)');
  readonly coverColor = input('var(--c-primary)');
  readonly textAlign = input<'left' | 'center' | 'right'>('left');
  /**
   * El subrayado se aplica aquí dentro a propósito: `text-decoration` no se
   * propaga a descendientes posicionados de forma absoluta, que es como se
   * monta la caja del texto.
   */
  readonly underline = input(false);
  /** Duración total del controller, en ms. */
  readonly duration = input<number>(Durations.slideLong);

  protected readonly visibleTiming = computed(() =>
    toCssTiming(intervalTiming(this.duration(), 0, 0.35)),
  );
  protected readonly coverTiming = computed(() =>
    toCssTiming(intervalTiming(this.duration(), 0.35, 0.7)),
  );
  protected readonly fadeTiming = computed(() =>
    toCssTiming(intervalTiming(this.duration(), 0.35, 1, 'easeOut')),
  );
  protected readonly textTiming = computed(() =>
    toCssTiming(intervalTiming(this.duration(), 0.6, 1)),
  );
}
