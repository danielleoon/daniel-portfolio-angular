import { DotFieldComponent } from '../../shared/interactive/dot-field.component';
import { MagneticDirective, TiltDirective } from '../../shared/directives/pointer-effects.directive';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { AssetPath } from '../../../data/datasources/local/asset-paths';
import { GetSocialLinksUseCase } from '../../../domain/usecases';
import { ViewportService } from '../../../core/layout/viewport.service';
import { openExternalLink } from '../../../core/utils/external-link';
import { LanguageStore } from '../../state/language.store';
import { BubbleButtonComponent } from '../../shared/components/bubble-button/bubble-button.component';
import { LineThroughTextComponent } from '../../shared/components/line-through-text/line-through-text.component';
import { SlideBoxTextComponent } from '../../shared/components/slide-box-text/slide-box-text.component';
import { SlideUpComponent } from '../../shared/components/slide-up/slide-up.component';
import { ScrollDownButtonComponent } from './scroll-down-button.component';

/**
 * Port de `HomePageHeader` + `AboutDev`: el hero de la portada.
 *
 * Conserva las dos franjas diagonales del fondo, la entrada escalonada de los
 * logos de empresa y los mismos tamaños proporcionales del original.
 */
@Component({
  selector: 'app-home-header',
  imports: [DotFieldComponent, MagneticDirective, TiltDirective, 
    SlideBoxTextComponent,
    SlideUpComponent,
    BubbleButtonComponent,
    LineThroughTextComponent,
    ScrollDownButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-header.component.html',
  styleUrl: './home-header.component.scss',
})
export class HomeHeaderComponent {
  readonly play = input(false);

  readonly worksTap = output<void>();
  readonly scrollDownTap = output<void>();

  protected readonly viewport = inject(ViewportService);
  protected readonly i18n = inject(LanguageStore);
  private readonly getSocialLinks = inject(GetSocialLinksUseCase);

  protected readonly profileSrc = AssetPath.profile;

  protected readonly socials = computed(() =>
    this.getSocialLinks.execute(this.i18n.language()),
  );

  /** Por debajo de 768 px el hero se apila, igual que en Flutter. */
  protected readonly isCompact = computed(() => this.viewport.width() < 768);

  protected readonly minHeight = computed(() =>
    this.isCompact() ? 0 : this.viewport.responsive({ xs: 0, lg: 640, md: 600 }),
  );

  protected readonly padding = computed(() => {
    const width = this.viewport.width();
    const left = this.viewport.responsive({
      xs: 20,
      lg: width * 0.1,
      sm: width * 0.08,
    });
    const right = this.viewport.responsive({
      xs: 20,
      lg: width * 0.08,
      sm: width * 0.08,
    });
    const top = this.isCompact()
      ? this.viewport.responsive({ xs: 96, lg: 112, sm: 96 })
      : this.viewport.responsive({ xs: 56, lg: 120, md: 96, sm: 56 });
    const bottom = this.viewport.responsive({ xs: 36, lg: 88, md: 72, sm: 40 });

    return `${top}px ${right}px ${bottom}px ${left}px`;
  });

  /** Ancho de la columna de texto: 42 % en escritorio, todo el ancho en compacto. */
  protected readonly textColumnWidth = computed(() =>
    this.isCompact() ? this.viewport.width() : this.viewport.width() * 0.42,
  );

  protected readonly headerFontSize = computed(() =>
    this.viewport.responsive({ xs: 30, lg: 50, md: 38, sm: 34 }),
  );

  protected readonly textFontSize = computed(() =>
    this.viewport.responsive({ xs: 24, lg: 44, md: 32, sm: 28 }),
  );

  protected readonly bodyFontSize = computed(() =>
    this.viewport.responsive({ xs: 16, lg: 18 }),
  );

  protected readonly ctaFontSize = computed(() =>
    this.viewport.responsive({ xs: 14, lg: 16, sm: 15 }),
  );

  protected readonly descriptionWidth = computed(() => {
    const width = this.textColumnWidth();
    return this.viewport.responsive({
      xs: width * 0.75,
      lg: width,
      md: width,
      sm: width,
    });
  });

  /** Contenedor de los cuatro logos de empresa. */
  protected readonly logosWidth = computed(() => {
    const width = this.textColumnWidth();
    return this.viewport.responsive({
      xs: width * 0.82,
      lg: width * 0.82,
      md: width * 0.78,
      sm: width * 0.7,
    });
  });

  protected readonly logoWidth = computed(() => this.logosWidth() / 3.6);

  /** Logos con sus retardos escalonados, como los `Interval` del original. */
  protected readonly companyLogos = computed(() => [
    { src: AssetPath.boschLogo, alt: 'Bosch', delay: 350, padding: 12 },
    { src: AssetPath.siemensLogo, alt: 'Siemens', delay: 392, padding: 10 },
    { src: AssetPath.leanceLogo, alt: 'LeanCe', delay: 434, padding: 12 },
    { src: AssetPath.ientcLogo, alt: 'IENTC', delay: 476, padding: 12 },
  ]);

  protected openSocial(url: string): void {
    openExternalLink(url);
  }
}
