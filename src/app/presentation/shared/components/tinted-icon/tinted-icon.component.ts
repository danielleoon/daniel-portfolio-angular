import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * Reproduce `Image.asset(path, color: ...)` de Flutter, que repinta los píxeles
 * opacos del PNG con un color. En web se consigue usando la imagen como máscara
 * de un bloque del color deseado, así se conserva el mismo arte original.
 */
@Component({
  selector: 'app-tinted-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  host: {
    role: 'presentation',
    '[style.width.px]': 'width()',
    '[style.height.px]': 'height()',
    '[style.backgroundColor]': 'color()',
    '[style.maskImage]': 'mask()',
    '[style.webkitMaskImage]': 'mask()',
  },
  styles: [
    `
      :host {
        display: inline-block;
        flex: none;
        mask-repeat: no-repeat;
        mask-position: center;
        mask-size: contain;
        -webkit-mask-repeat: no-repeat;
        -webkit-mask-position: center;
        -webkit-mask-size: contain;
      }
    `,
  ],
})
export class TintedIconComponent {
  /** Ruta relativa al asset, p. ej. `assets/images/right-arrow.png`. */
  readonly src = input.required<string>();
  readonly color = input('#ffffff');
  readonly width = input.required<number>();
  readonly height = input.required<number>();

  protected readonly mask = computed(() => `url("${this.src()}")`);
}
