import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  computed,
  viewChild,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { AppRoute, Experience } from '../../../domain/entities';
import { GetExperienceUseCase } from '../../../domain/usecases';
import { ViewportService } from '../../../core/layout/viewport.service';
import { LanguageStore } from '../../state/language.store';
import { PageMetricsService } from '../../state/page-metrics.service';
import { PageTransitionStore } from '../../state/page-transition.store';
import { PageWrapperComponent } from '../../layout/page-wrapper/page-wrapper.component';
import { AnimatedFooterComponent } from '../../layout/animated-footer/animated-footer.component';
import { ContentBuilderComponent } from '../../shared/components/content-builder/content-builder.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { SlideBoxTextComponent } from '../../shared/components/slide-box-text/slide-box-text.component';
import { SlideUpComponent } from '../../shared/components/slide-up/slide-up.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

/**
 * Port de `ExperiencePage`: portada y un bloque numerado por cada puesto, con
 * la empresa, el cargo y las responsabilidades.
 */
@Component({
  selector: 'app-experience',
  imports: [
    PageWrapperComponent,
    AnimatedFooterComponent,
    ContentBuilderComponent,
    PageHeaderComponent,
    SlideBoxTextComponent,
    SlideUpComponent,
    RevealOnScrollDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
})
export class ExperienceComponent {
  protected readonly route = AppRoute.experience;
  protected readonly viewport = inject(ViewportService);
  protected readonly metrics = inject(PageMetricsService);
  protected readonly i18n = inject(LanguageStore);

  private readonly router = inject(Router);
  private readonly transitions = inject(PageTransitionStore);
  private readonly getExperience = inject(GetExperienceUseCase);

  protected readonly entered = signal(false);

  private readonly timeline = viewChild<ElementRef<HTMLElement>>('timeline');
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    // La línea de tiempo se llena hasta la mitad de la pantalla mientras se
    // recorre la página; se escribe como variable CSS, fuera de la zona.
    afterNextRender(() => {
      let frame = 0;
      const update = () => {
        frame = 0;
        const element = this.timeline()?.nativeElement;
        if (!element) return;
        const rect = element.getBoundingClientRect();
        const progress = (window.innerHeight * 0.55 - rect.top) / rect.height;
        element.style.setProperty('--progress', `${Math.min(Math.max(progress, 0), 1)}`);
      };
      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      this.zone.runOutsideAngular(() => {
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
      });
      update();
      this.destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      });
    });
  }

  protected readonly experiences = computed<readonly Experience[]>(() =>
    this.getExperience.execute(this.i18n.language()),
  );

  protected readonly companySize = computed(() =>
    this.viewport.responsive({ xs: 18, lg: 20 }),
  );
  protected readonly positionSize = computed(() =>
    this.viewport.responsive({ xs: 16, lg: 18 }),
  );
  protected readonly roleSize = computed(() =>
    this.viewport.responsive({ xs: 16, lg: 17 }),
  );

  protected sectionNumber(index: number): string {
    return `/0${index + 1}`;
  }

  protected goToContact(): void {
    this.transitions.markNavigated();
    void this.router.navigateByUrl(AppRoute.contact);
  }
}
