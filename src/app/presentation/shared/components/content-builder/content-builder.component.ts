import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ViewportService } from '../../../../core/layout/viewport.service';
import { SlideBoxTextComponent } from '../slide-box-text/slide-box-text.component';

/**
 * Port de `ContentBuilder`: el bloque "/01 SECCIÓN" con su título, cuerpo y pie.
 *
 * En escritorio el número y la sección quedan en una columna a la izquierda y el
 * contenido ocupa el 75 % restante; por debajo de 768 px todo se apila.
 */
@Component({
  selector: 'app-content-builder',
  imports: [SlideBoxTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-stacked]': 'viewport.isMobileOrTablet()',
  },
  template: `
    <div class="marker">
      <app-slide-box-text class="number" [text]="number()" [play]="play()" />
      <app-slide-box-text class="section" [text]="section()" [play]="play()" />
    </div>

    <div class="content">
      @if (title()) {
        <app-slide-box-text
          class="title"
          [text]="title()"
          [play]="play()"
          [style.font-size.px]="titleSize()"
        />
      }
      <ng-content select="[heading]" />
      <div class="body"><ng-content /></div>
      <ng-content select="[footer]" />
    </div>
  `,
  styleUrl: './content-builder.component.scss',
})
export class ContentBuilderComponent {
  readonly number = input.required<string>();
  readonly section = input.required<string>();
  readonly title = input('');
  readonly play = input(false);

  protected readonly viewport = inject(ViewportService);

  protected readonly titleSize = computed(() =>
    this.viewport.responsive({ xs: 16, lg: 20 }),
  );
}
