import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { AppRoute } from '../../../domain/entities';
import {
  GetSocialLinksUseCase,
  GetTechnologiesUseCase,
} from '../../../domain/usecases';
import { AssetPath } from '../../../data/datasources/local/asset-paths';
import { ContactInfo } from '../../../data/datasources/local/ui-text.datasource';
import { ViewportService } from '../../../core/layout/viewport.service';
import { openExternalLink } from '../../../core/utils/external-link';
import { LanguageStore } from '../../state/language.store';
import { PageMetricsService } from '../../state/page-metrics.service';
import { PageTransitionStore } from '../../state/page-transition.store';
import { PageWrapperComponent } from '../../layout/page-wrapper/page-wrapper.component';
import { AnimatedFooterComponent } from '../../layout/animated-footer/animated-footer.component';
import { ContentBuilderComponent } from '../../shared/components/content-builder/content-builder.component';
import { LineThroughTextComponent } from '../../shared/components/line-through-text/line-through-text.component';
import { SlideBoxTextComponent } from '../../shared/components/slide-box-text/slide-box-text.component';
import { SlideUpComponent } from '../../shared/components/slide-up/slide-up.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import { SpotlightDirective, TiltDirective } from '../../shared/directives/pointer-effects.directive';

/**
 * Port de `AboutPage`: cabecera con retrato y tres bloques numerados
 * (historia, tecnología y contacto), más la cita final.
 */
@Component({
  selector: 'app-about',
  imports: [
    SpotlightDirective,
    TiltDirective,
    PageWrapperComponent,
    AnimatedFooterComponent,
    ContentBuilderComponent,
    LineThroughTextComponent,
    SlideBoxTextComponent,
    SlideUpComponent,
    RevealOnScrollDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  protected readonly route = AppRoute.about;
  protected readonly viewport = inject(ViewportService);
  protected readonly metrics = inject(PageMetricsService);
  protected readonly i18n = inject(LanguageStore);
  protected readonly portraitSrc = AssetPath.dev;
  protected readonly email = ContactInfo.email;

  private readonly router = inject(Router);
  private readonly transitions = inject(PageTransitionStore);
  private readonly getSocialLinks = inject(GetSocialLinksUseCase);
  private readonly getTechnologies = inject(GetTechnologiesUseCase);

  protected readonly entered = signal(false);

  protected readonly socials = computed(() =>
    this.getSocialLinks.execute(this.i18n.language()),
  );
  protected readonly technologyGroups = computed(() =>
    this.getTechnologies.execute(this.i18n.language()),
  );

  protected readonly isCompact = computed(() => this.viewport.isMobile());

  /** La columna de texto ocupa el 55 % del área de contenido en escritorio. */
  protected readonly descriptionWidth = computed(() =>
    this.isCompact() ? this.viewport.width() : this.metrics.contentWidth() * 0.55,
  );
  protected readonly portraitWidth = computed(() => this.metrics.contentWidth() * 0.44);
  protected readonly catchLineSize = computed(() =>
    this.viewport.responsive({ xs: 30, lg: 44, md: 34 }),
  );
  protected readonly quoteSize = computed(() =>
    this.viewport.responsive({ xs: 24, lg: 36, md: 28 }),
  );
  protected readonly quoteAuthorSize = computed(() =>
    this.viewport.responsive({ xs: 16, lg: 18, md: 16 }),
  );

  protected openSocial(url: string): void {
    openExternalLink(url);
  }

  protected openEmail(): void {
    window.location.href = `mailto:${this.email}`;
  }

  protected goToContact(): void {
    this.transitions.markNavigated();
    void this.router.navigateByUrl(AppRoute.contact);
  }
}
