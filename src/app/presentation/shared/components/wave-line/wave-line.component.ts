import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Port de `AnimatedWaveLine`: la línea vertical que late bajo la portada del
 * detalle de proyecto (1000 ms de ida y vuelta, en bucle).
 */
@Component({
  selector: 'app-wave-line',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  host: {
    '[style.--wave-height.px]': 'height()',
    '[style.--wave-width.px]': 'width()',
    '[style.--wave-color]': 'color()',
  },
  styles: [
    `
      :host {
        display: block;
        width: var(--wave-width, 1.5px);
        height: var(--wave-height, 100px);
        background-color: var(--wave-color, #ff2019);
        transform-origin: bottom center;
        animation: wave 2000ms cubic-bezier(0.4, 0, 0.2, 1) infinite;
      }

      @keyframes wave {
        0%,
        100% {
          transform: scaleY(0);
        }
        50% {
          transform: scaleY(1);
        }
      }
    `,
  ],
})
export class WaveLineComponent {
  readonly height = input(100);
  readonly width = input(1.5);
  readonly color = input('#ff2019');
}
