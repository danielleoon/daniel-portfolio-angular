import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { AppRoute, Project } from '../../../domain/entities';
import { GetAllProjectsUseCase } from '../../../domain/usecases';
import { ViewportService } from '../../../core/layout/viewport.service';
import { LanguageStore } from '../../state/language.store';
import { PageMetricsService } from '../../state/page-metrics.service';
import { PageTransitionStore } from '../../state/page-transition.store';
import { PageWrapperComponent } from '../../layout/page-wrapper/page-wrapper.component';
import { AnimatedFooterComponent } from '../../layout/animated-footer/animated-footer.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { ProjectItemLgComponent } from '../../shared/components/project-item/project-item-lg.component';
import { ProjectItemSmComponent } from '../../shared/components/project-item/project-item-sm.component';

/**
 * Port de `WorksPage`: portada a pantalla completa y el catálogo entero con
 * las mismas tarjetas solapadas de la Home.
 */
@Component({
  selector: 'app-works',
  imports: [
    PageWrapperComponent,
    AnimatedFooterComponent,
    PageHeaderComponent,
    ProjectItemLgComponent,
    ProjectItemSmComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './works.component.html',
  styleUrl: './works.component.scss',
})
export class WorksComponent {
  protected readonly route = AppRoute.works;
  protected readonly viewport = inject(ViewportService);
  protected readonly metrics = inject(PageMetricsService);
  protected readonly i18n = inject(LanguageStore);

  private readonly router = inject(Router);
  private readonly transitions = inject(PageTransitionStore);
  private readonly getAllProjects = inject(GetAllProjectsUseCase);

  protected readonly entered = signal(false);

  protected readonly projects = computed<readonly Project[]>(() =>
    this.getAllProjects.execute(this.i18n.language()),
  );

  protected readonly isCompact = computed(() => this.viewport.isMobile());
  protected readonly itemHeight = computed(() => this.viewport.assignHeight(0.4));
  protected readonly subHeight = computed(() => (3 / 4) * this.itemHeight());
  protected readonly stackHeight = computed(
    () =>
      this.subHeight() * this.projects().length +
      (this.itemHeight() - this.subHeight()),
  );

  protected projectNumber(index: number): string {
    return index + 1 > 9 ? `${index + 1}` : `0${index + 1}`;
  }

  protected stackZIndex(index: number): number {
    return this.projects().length - index;
  }

  protected openProject(project: Project): void {
    this.transitions.markNavigated();
    void this.router.navigateByUrl(`${AppRoute.projectDetail}/${project.routeId}`);
  }

  protected goToContact(): void {
    this.transitions.markNavigated();
    void this.router.navigateByUrl(AppRoute.contact);
  }
}
