import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { AppRoute, Project } from '../../../domain/entities';
import { GetProjectDetailUseCase } from '../../../domain/usecases';
import { ViewportService } from '../../../core/layout/viewport.service';
import { openExternalLink } from '../../../core/utils/external-link';
import { LanguageStore } from '../../state/language.store';
import { PageMetricsService } from '../../state/page-metrics.service';
import { PageTransitionStore } from '../../state/page-transition.store';
import { PageWrapperComponent } from '../../layout/page-wrapper/page-wrapper.component';
import { SimpleFooterComponent } from '../../layout/simple-footer/simple-footer.component';
import { BubbleButtonComponent } from '../../shared/components/bubble-button/bubble-button.component';
import { SlideBoxTextComponent } from '../../shared/components/slide-box-text/slide-box-text.component';
import { SlideUpComponent } from '../../shared/components/slide-up/slide-up.component';
import { StoreBadgeComponent } from '../../shared/components/store-badge/store-badge.component';
import { WaveLineComponent } from '../../shared/components/wave-line/wave-line.component';
import { ParallaxDirective } from '../../shared/directives/pointer-effects.directive';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

const WAVE_HEIGHT = 100;

/**
 * Port de `ProjectDetailPage`: portada a pantalla completa con el título sobre
 * la imagen, la ficha del proyecto, el álbum de capturas y el enlace al
 * siguiente proyecto. El navbar toma los colores del propio proyecto.
 */
@Component({
  selector: 'app-project-detail',
  imports: [
    PageWrapperComponent,
    SimpleFooterComponent,
    BubbleButtonComponent,
    SlideBoxTextComponent,
    SlideUpComponent,
    StoreBadgeComponent,
    WaveLineComponent,
    RevealOnScrollDirective,
    ParallaxDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
  host: { '(document:keydown)': 'onKey($event)' },
})
export class ProjectDetailComponent {
  protected readonly route = AppRoute.projectDetail;
  protected readonly waveHeight = WAVE_HEIGHT;
  protected readonly viewport = inject(ViewportService);
  protected readonly metrics = inject(PageMetricsService);
  protected readonly i18n = inject(LanguageStore);

  private readonly router = inject(Router);
  private readonly transitions = inject(PageTransitionStore);
  private readonly getDetail = inject(GetProjectDetailUseCase);
  private readonly params = toSignal(inject(ActivatedRoute).paramMap);

  protected readonly entered = signal(false);
  protected readonly nextHovered = signal(false);
  /** Índice de la captura ampliada, o `null` si el visor está cerrado. */
  protected readonly zoom = signal<number | null>(null);

  /** Stack del proyecto, una píldora por tecnología. */
  protected readonly stack = computed(() =>
    (this.detail()?.project.technologyUsed ?? '')
      .split('·')
      .map((item) => item.trim())
      .filter(Boolean),
  );

  protected onKey(event: KeyboardEvent): void {
    const index = this.zoom();
    if (index === null) return;
    const total = this.detail()?.project.projectAssets.length ?? 0;
    if (event.key === 'Escape') this.zoom.set(null);
    if (event.key === 'ArrowRight') this.zoom.set((index + 1) % total);
    if (event.key === 'ArrowLeft') this.zoom.set((index - 1 + total) % total);
  }

  protected readonly detail = computed(() => {
    const routeId = this.params()?.get('routeId') ?? '';
    return this.getDetail.execute(routeId, this.i18n.language());
  });

  protected readonly project = computed<Project | undefined>(
    () => this.detail()?.project,
  );

  protected readonly contentWidth = computed(() =>
    this.viewport.responsive({
      xs: this.viewport.assignWidth(0.6),
      lg: this.viewport.assignWidth(0.8),
    }),
  );
  protected readonly paddingRight = computed(() =>
    this.viewport.responsive({
      xs: this.viewport.assignWidth(0.1),
      lg: this.viewport.assignWidth(0.25),
    }),
  );

  /** Ficha de datos: dos columnas en escritorio. */
  protected readonly dataWidth = computed(() =>
    this.viewport.responsive({
      xs: this.contentWidth(),
      lg: this.contentWidth() * 0.55,
      md: this.contentWidth() * 0.75,
    }),
  );
  protected readonly dataSpacing = computed(() =>
    this.viewport.responsive({ xs: this.contentWidth() * 0.1, lg: 48, md: 36 }),
  );
  protected readonly dataItemWidth = computed(
    () => (this.dataWidth() - this.dataSpacing()) / 2,
  );

  protected readonly linkButtonWidth = computed(() =>
    this.viewport.responsive({ xs: 118, lg: 150, md: 150 }),
  );
  protected readonly linkButtonStart = computed(() =>
    this.viewport.responsive({ xs: 36, lg: 50, md: 50 }),
  );
  protected readonly nextTitleSize = computed(() =>
    this.viewport.responsive({ xs: 28, lg: 48, md: 40, sm: 36 }),
  );
  protected readonly nextCoverHeight = computed(() =>
    this.viewport.assignHeight(0.3),
  );

  protected open(url?: string): void {
    if (url) {
      openExternalLink(url);
    }
  }

  protected goToNext(next: Project): void {
    this.transitions.markNavigated();
    void this.router.navigateByUrl(`${AppRoute.projectDetail}/${next.routeId}`);
  }

  protected goToWorks(): void {
    this.transitions.markNavigated();
    void this.router.navigateByUrl(AppRoute.works);
  }
}
