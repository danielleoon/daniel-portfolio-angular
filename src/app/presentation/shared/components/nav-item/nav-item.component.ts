import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { LineThroughTextComponent } from '../line-through-text/line-through-text.component';

/**
 * Port de `NavItem`.
 *
 * En escritorio es solo texto con la línea animada (y con animación de entrada
 * cuando es el elemento activo). En el drawer móvil aparece además el número de
 * orden en grande detrás del título, que solo se ve en el activo o al hacer hover.
 */
@Component({
  selector: 'app-nav-item',
  imports: [LineThroughTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-mobile]': 'mobile()',
    '[class.is-selected]': 'selected()',
  },
  template: `
    @if (mobile()) {
      <span class="index" aria-hidden="true">{{ paddedIndex() }}</span>
      <span class="mobile-title">
        <app-line-through-text
          [text]="title().toLowerCase()"
          [lineColor]="'var(--c-white)'"
          [lineThickness]="4"
          (tapped)="tapped.emit()"
        />
      </span>
    } @else {
      <app-line-through-text
        [text]="title()"
        [hasOffsetAnimation]="true"
        [hasSlideBoxAnimation]="selected()"
        [play]="play()"
        [lineColor]="selectedColor()"
        (tapped)="tapped.emit()"
      />
    }
  `,
  styleUrl: './nav-item.component.scss',
})
export class NavItemComponent {
  readonly title = input.required<string>();
  readonly index = input.required<number>();
  readonly selected = input(false);
  readonly mobile = input(false);
  readonly play = input(false);
  readonly titleColor = input('var(--c-grey-600)');
  readonly selectedColor = input('var(--c-letter)');

  readonly tapped = output<void>();

  protected paddedIndex(): string {
    return `0${this.index()}`;
  }
}
