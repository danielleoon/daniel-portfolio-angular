import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { Curves, Durations } from '../../../../core/utils/animation';
import { SlideBoxTextComponent } from '../slide-box-text/slide-box-text.component';

/**
 * Port de `AnimatedLineThroughText`.
 *
 * Al entrar el ratón, una línea tacha el texto de izquierda a derecha; al salir,
 * la línea se borra también desde la izquierda (en el original eso se lograba
 * con una segunda línea del color de fondo; aquí basta con conmutar
 * `transform-origin`, que da exactamente el mismo movimiento).
 *
 * Opcionalmente comparte la animación de entrada con `app-slide-box-text`.
 */
@Component({
  selector: 'app-line-through-text',
  imports: [SlideBoxTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[style.--line-color]': 'lineColor()',
    '[style.--line-thickness.px]': 'lineThickness()',
    '[style.--line-duration]': 'duration() + "ms"',
    '[style.--line-easing]': 'easing',
    '[class.is-underlined]': 'underlinedByDefault()',
    '[class.has-offset]': 'hasOffsetAnimation()',
    '[style.--offset-shift]': 'shift()',
  },
  template: `
    <button type="button" class="target" (click)="tapped.emit()">
      @if (hasSlideBoxAnimation()) {
        <app-slide-box-text
          [text]="text()"
          [play]="play()"
          [boxColor]="slideBoxColor()"
          [coverColor]="slideBoxCoverColor()"
          [underline]="underlinedByDefault()"
        />
      } @else {
        <span class="label">{{ text() }}</span>
      }
      <span class="line" aria-hidden="true"></span>
    </button>
  `,
  styleUrl: './line-through-text.component.scss',
})
export class LineThroughTextComponent {
  readonly text = input.required<string>();
  readonly lineColor = input('var(--c-letter)');
  readonly lineThickness = input(2);
  readonly duration = input(Durations.hover);
  readonly underlinedByDefault = input(false);
  readonly hasOffsetAnimation = input(false);
  /** Desplazamiento horizontal al hacer hover (0.15 = 15 %). */
  readonly offset = input(0.15);
  readonly hasSlideBoxAnimation = input(false);
  readonly play = input(false);
  readonly slideBoxColor = input('var(--c-letter)');
  readonly slideBoxCoverColor = input('var(--c-primary)');

  readonly tapped = output<void>();

  protected readonly easing = Curves.fastOutSlowIn;

  protected shift(): string {
    return `${this.offset() * 100}%`;
  }
}
