import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { AssetPath } from '../../../../data/datasources/local/asset-paths';
import { ViewportService } from '../../../../core/layout/viewport.service';
import { SlideBoxTextComponent } from '../slide-box-text/slide-box-text.component';

/**
 * Port de `PageHeader`: portada a pantalla completa con el título animado y la
 * flecha que sube y baja en bucle (1500 ms, easeInOut, ida y vuelta).
 */
@Component({
  selector: 'app-page-header',
  imports: [SlideBoxTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-header">
      <img class="backdrop" [src]="worksSrc" alt="" aria-hidden="true" />
      <h1 class="heading" [style.font-size.px]="headingSize()">
        <app-slide-box-text [text]="heading()" [play]="play()" />
      </h1>
      <img class="arrow" [src]="arrowSrc" alt="" aria-hidden="true" />
    </div>
  `,
  styleUrl: './page-header.component.scss',
})
export class PageHeaderComponent {
  readonly heading = input.required<string>();
  readonly play = input(false);

  private readonly viewport = inject(ViewportService);

  protected readonly worksSrc = AssetPath.works;
  protected readonly arrowSrc = AssetPath.arrowDownIos;

  protected readonly headingSize = computed(() =>
    this.viewport.responsive({ xs: 40, lg: 60 }),
  );
}
