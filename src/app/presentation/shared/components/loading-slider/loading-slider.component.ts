import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Curves, Durations } from '../../../../core/utils/animation';

/**
 * Port de `LoadingSlider`: el panel que barre la pantalla al cambiar de página.
 *
 * `forward` lo hace crecer de 0 a todo el ancho (salida de la página actual) y
 * el modo inverso lo encoge desde la derecha (entrada de la nueva página).
 */
@Component({
  selector: 'app-loading-slider',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  host: {
    '[class.is-forward]': 'forward()',
    '[class.is-playing]': 'play()',
    '[style.--slider-color]': 'color()',
    '[style.--slider-duration]': 'duration() + "ms"',
    '[style.--slider-easing]': 'easing',
  },
  styleUrl: './loading-slider.component.scss',
})
export class LoadingSliderComponent {
  readonly play = input(false);
  /** `true`: crece de izquierda a derecha. `false`: se retira hacia la derecha. */
  readonly forward = input(true);
  readonly color = input('var(--c-slider)');
  readonly duration = input(Durations.pageSlider);

  protected readonly easing = Curves.fastLinearToSlowEaseIn;
}
