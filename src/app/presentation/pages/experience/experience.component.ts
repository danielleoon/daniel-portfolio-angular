import {
  ChangeDetectionStrategy,
  Component,
  computed,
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
