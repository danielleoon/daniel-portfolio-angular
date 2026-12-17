import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Curves } from '../../../../core/utils/animation';

/**
 * Port de `AeriumButton` (el botón "Descarga CV" del navbar).
 *
 * En reposo el relleno cubre todo el botón; al hacer hover se retira hacia la
 * derecha dejando ver el color de fondo, mientras el texto invierte su color.
 */
@Component({
  selector: 'app-outline-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[style.--btn-width.px]': 'width()',
    '[style.--btn-height.px]': 'height()',
    '[style.--btn-fill]': 'buttonColor()',
    '[style.--btn-border]': 'borderColor()',
    '[style.--btn-hover]': 'onHoverColor()',
    '[style.--btn-easing]': 'easing',
  },
  template: `
    <button type="button" class="outline-btn" (click)="pressed.emit()">
      <span class="fill" aria-hidden="true"></span>
      <span class="label">{{ title() }}</span>
    </button>
  `,
  styleUrl: './outline-button.component.scss',
})
export class OutlineButtonComponent {
  readonly title = input('');
  readonly width = input(120);
  readonly height = input(44);
  /** Color del relleno en reposo. */
  readonly buttonColor = input('#ffffff');
  readonly borderColor = input('var(--c-letter)');
  /** Color que queda visible al hacer hover. */
  readonly onHoverColor = input('var(--c-letter)');

  readonly pressed = output<void>();

  protected readonly easing = Curves.fastOutSlowIn;
}
