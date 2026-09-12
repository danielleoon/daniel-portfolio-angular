import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  output,
} from '@angular/core';
import { AssetPath } from '../../../data/datasources/local/asset-paths';
import { ViewportService } from '../../../core/layout/viewport.service';
import { LanguageStore } from '../../state/language.store';
import { BubbleButtonComponent } from '../../shared/components/bubble-button/bubble-button.component';
import { SlideUpComponent } from '../../shared/components/slide-up/slide-up.component';
import { TintedIconComponent } from '../../shared/components/tinted-icon/tinted-icon.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import { SimpleFooterComponent } from '../simple-footer/simple-footer.component';

/**
 * Port de `AnimatedFooter`: el bloque oscuro de cierre con la llamada a la
 * acción. Se anima al entrar en pantalla (>10 % visible), igual que el
 * `VisibilityDetector` del original.
 */
@Component({
  selector: 'app-animated-footer',
  imports: [
    BubbleButtonComponent,
    SlideUpComponent,
    TintedIconComponent,
    SimpleFooterComponent,
    RevealOnScrollDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './animated-footer.component.html',
  styleUrl: './animated-footer.component.scss',
})
export class AnimatedFooterComponent {
  readonly contactTap = output<void>();

  protected readonly i18n = inject(LanguageStore);
  protected readonly viewport = inject(ViewportService);
  protected readonly circleSrc = AssetPath.circle;

  protected readonly circleSize = computed(() =>
    this.viewport.responsive({ xs: 100, lg: 150 }),
  );
  /** El círculo se ancla a la derecha con la misma fracción que el original. */
  protected readonly circleRight = computed(() =>
    this.viewport.responsive({
      xs: this.viewport.assignWidth(0.2),
      lg: this.viewport.assignWidth(0.3),
      md: this.viewport.assignWidth(0.2),
    }),
  );
  protected readonly titleSize = computed(() =>
    this.viewport.responsive({ xs: 30, lg: 60, md: 50 }),
  );
  protected readonly height = computed(() => this.viewport.assignHeight(0.8));
}
