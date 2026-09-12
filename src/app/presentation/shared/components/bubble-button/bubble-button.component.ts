import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { AssetPath } from '../../../../data/datasources/local/asset-paths';
import { TintedIconComponent } from '../tinted-icon/tinted-icon.component';
import { Curves, Durations } from '../../../../core/utils/animation';

/**
 * Port de `AnimatedBubbleButton`.
 *
 * La píldora arranca como un círculo pequeño detrás del texto y se expande
 * hasta `targetWidth` al pasar el ratón, mientras el conjunto se desplaza un
 * 10 % a la derecha. El texto siempre va centrado sobre el ancho final, tal
 * como en el original.
 */
@Component({
  selector: 'app-bubble-button',
  imports: [TintedIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-hovered]': 'isHovered()',
    '[style.--pill-start.px]': 'startWidth()',
    '[style.--pill-target.px]': 'targetWidth()',
    '[style.--pill-height.px]': 'height()',
    '[style.--pill-radius.px]': 'borderRadius()',
    '[style.--pill-color]': 'color()',
    '[style.--pill-duration]': 'duration() + "ms"',
    '[style.--pill-shift]': 'shift()',
    '[style.--pill-easing]': 'easeIn',
    '[style.--label-top.px]': 'labelTop()',
    '[style.--label-color]': 'titleColor()',
    '[style.--label-size.px]': 'titleSize()',
  },
  template: `
    <button
      type="button"
      class="bubble"
      (mouseenter)="setHover(true)"
      (mouseleave)="setHover(false)"
      (focus)="setHover(true)"
      (blur)="setHover(false)"
      (click)="tapped.emit()"
    >
      <span class="pill" aria-hidden="true"></span>
      <span class="label">
        <span class="title">{{ title() }}</span>
        <app-tinted-icon
          class="arrow"
          [src]="arrowSrc"
          [color]="imageColor()"
          [width]="20"
          [height]="20"
        />
      </span>
    </button>
  `,
  styleUrl: './bubble-button.component.scss',
})
export class BubbleButtonComponent {
  readonly title = input('');
  readonly startWidth = input(50);
  readonly targetWidth = input(150);
  readonly height = input(50);
  readonly borderRadius = input(80);
  readonly color = input('#868585');
  readonly imageColor = input('#ffffff');
  /** Por defecto blanco, como el `bodyLarge.copyWith(color: accentColor)` original. */
  readonly titleColor = input('#ffffff');
  readonly titleSize = input(16);
  readonly duration = input(Durations.hover);
  /** Desplazamiento horizontal al hacer hover (0.1 = 10 % del ancho). */
  readonly targetOffset = input(0.1);
  /**
   * Permite que el contenedor controle el hover, como hacía
   * `controlsOwnAnimation: false` en las tarjetas de proyecto.
   */
  readonly hovering = input<boolean | null>(null);

  readonly tapped = output<void>();
  readonly hoverChange = output<boolean>();

  protected readonly easeIn = Curves.easeIn;
  protected readonly arrowSrc = AssetPath.arrowRight;

  private readonly ownHover = signal(false);

  protected readonly isHovered = computed(() => this.hovering() ?? this.ownHover());
  protected readonly shift = computed(() => `${this.targetOffset() * 100}%`);
  protected readonly labelTop = computed(() => this.height() / 3);

  protected setHover(hovering: boolean): void {
    this.ownHover.set(hovering);
    this.hoverChange.emit(hovering);
  }
}
