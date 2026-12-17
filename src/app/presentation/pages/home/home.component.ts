import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { AppRoute, Project } from '../../../domain/entities';
import { GetRecentWorksUseCase } from '../../../domain/usecases';
import { AssetPath } from '../../../data/datasources/local/asset-paths';
import { ViewportService } from '../../../core/layout/viewport.service';
import { scrollToElement } from '../../../core/utils/scroll';
import { LanguageStore } from '../../state/language.store';
import { PageTransitionStore } from '../../state/page-transition.store';
import { PageWrapperComponent } from '../../layout/page-wrapper/page-wrapper.component';
import { AnimatedFooterComponent } from '../../layout/animated-footer/animated-footer.component';
import { ProjectItemLgComponent } from '../../shared/components/project-item/project-item-lg.component';
import { ProjectItemSmComponent } from '../../shared/components/project-item/project-item-sm.component';
import { SlideBoxTextComponent } from '../../shared/components/slide-box-text/slide-box-text.component';
import { SlideUpComponent } from '../../shared/components/slide-up/slide-up.component';
import { TintedIconComponent } from '../../shared/components/tinted-icon/tinted-icon.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import { HomeHeaderComponent } from './home-header.component';
import { TechMarqueeComponent } from './tech-marquee.component';
import { ProcessTrackComponent } from './process-track.component';
import { TerminalComponent } from '../../shared/interactive/terminal.component';
import { EngineeringLensComponent } from './engineering-lens.component';
import { LoadingHomeComponent } from './loading-home.component';

/**
 * Port de `HomePage`.
 *
 * Las tarjetas grandes se superponen entre sí: cada una ocupa el 40 % del alto
 * del viewport pero avanza solo un 75 % de esa altura, que es lo que crea el
 * efecto de pila del diseño original.
 */
@Component({
  selector: 'app-home',
  imports: [
    PageWrapperComponent,
    AnimatedFooterComponent,
    HomeHeaderComponent,
    EngineeringLensComponent,
    TechMarqueeComponent,
    ProcessTrackComponent,
    TerminalComponent,
    LoadingHomeComponent,
    ProjectItemLgComponent,
    ProjectItemSmComponent,
    SlideBoxTextComponent,
    SlideUpComponent,
    TintedIconComponent,
    RevealOnScrollDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  protected readonly route = AppRoute.home;
  protected readonly viewport = inject(ViewportService);
  protected readonly i18n = inject(LanguageStore);
  protected readonly transitions = inject(PageTransitionStore);
  protected readonly arrowRightSrc = AssetPath.arrowRight;

  private readonly router = inject(Router);
  private readonly getRecentWorks = inject(GetRecentWorksUseCase);
  private readonly worksAnchor = viewChild<ElementRef<HTMLElement>>('worksAnchor');

  /** Arranca las animaciones de entrada cuando termina la carga de la página. */
  protected readonly entered = signal(false);

  protected readonly projects = computed<readonly Project[]>(() =>
    this.getRecentWorks.execute(this.i18n.language()),
  );

  protected readonly isCompact = computed(() => this.viewport.isMobile());
  protected readonly cursorLabel = computed(() => (this.i18n.language() === 'es' ? 'ver' : 'view'));

  /** La Home solo muestra la animación de bienvenida en la primera visita. */
  protected readonly hasUnveilAnimation = computed(() =>
    this.transitions.hasNavigated(),
  );

  protected readonly itemHeight = computed(() => this.viewport.assignHeight(0.4));
  protected readonly subHeight = computed(() => (3 / 4) * this.itemHeight());
  protected readonly stackHeight = computed(
    () =>
      this.subHeight() * this.projects().length +
      (this.itemHeight() - this.subHeight()),
  );

  protected readonly sideMargin = computed(() =>
    this.viewport.responsive({
      xs: this.viewport.assignWidth(0.1),
      lg: this.viewport.assignWidth(0.15),
      sm: this.viewport.assignWidth(0.15),
    }),
  );

  protected readonly sectionTitleSize = computed(() =>
    this.viewport.responsive({ xs: 30, lg: 48, md: 40, sm: 36 }),
  );

  protected readonly linkFontSize = computed(() =>
    this.viewport.responsive({ xs: 30, lg: 40, md: 36, sm: 32 }),
  );

  protected readonly bodyFontSize = computed(() =>
    this.viewport.responsive({ xs: 16, lg: 18 }),
  );

  protected readonly moreLabelSize = computed(() =>
    this.viewport.responsive({ xs: 11, lg: 12 }),
  );

  /** Separadores proporcionales al alto del viewport (`CustomSpacer`). */
  protected spacer(factor: number): number {
    return this.viewport.assignHeight(factor);
  }

  protected projectNumber(index: number): string {
    return index + 1 > 9 ? `${index + 1}` : `0${index + 1}`;
  }

  /** La tarjeta 0 queda encima de la 1, y así sucesivamente. */
  protected stackZIndex(index: number): number {
    return this.projects().length - index;
  }

  protected onEntered(): void {
    this.entered.set(true);
  }

  protected scrollToWorks(): void {
    scrollToElement(this.worksAnchor()?.nativeElement ?? null, 100);
  }

  protected goToWorks(): void {
    this.transitions.markNavigated();
    void this.router.navigateByUrl(AppRoute.works);
  }

  protected goToContact(): void {
    this.transitions.markNavigated();
    void this.router.navigateByUrl(AppRoute.contact);
  }

  protected openProject(project: Project): void {
    this.transitions.markNavigated();
    void this.router.navigateByUrl(`${AppRoute.projectDetail}/${project.routeId}`);
  }
}
