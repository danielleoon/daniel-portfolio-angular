import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { AppRoute, Certification } from '../../../domain/entities';
import { GetCertificationsUseCase } from '../../../domain/usecases';
import { ViewportService } from '../../../core/layout/viewport.service';
import { openExternalLink } from '../../../core/utils/external-link';
import { LanguageStore } from '../../state/language.store';
import { PageMetricsService } from '../../state/page-metrics.service';
import { PageWrapperComponent } from '../../layout/page-wrapper/page-wrapper.component';
import { SimpleFooterComponent } from '../../layout/simple-footer/simple-footer.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

/**
 * Port de `CertificationPage`.
 *
 * Las tarjetas aparecen escalonadas y al pasar el ratón se oscurecen mostrando
 * el título y quién otorga la certificación.
 */
@Component({
  selector: 'app-certifications',
  imports: [
    PageWrapperComponent,
    SimpleFooterComponent,
    PageHeaderComponent,
    RevealOnScrollDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './certifications.component.html',
  styleUrl: './certifications.component.scss',
})
export class CertificationsComponent {
  protected readonly route = AppRoute.certifications;
  protected readonly viewport = inject(ViewportService);
  protected readonly metrics = inject(PageMetricsService);
  protected readonly i18n = inject(LanguageStore);

  private readonly getCertifications = inject(GetCertificationsUseCase);

  protected readonly entered = signal(false);

  protected readonly certifications = computed<readonly Certification[]>(() =>
    this.getCertifications.execute(this.i18n.language()),
  );

  protected readonly contentWidth = computed(() =>
    this.viewport.responsive({
      xs: this.viewport.assignWidth(0.8),
      lg: this.viewport.assignWidth(0.7),
      sm: this.viewport.assignWidth(0.8),
    }),
  );

  /** Cada tarjeta ocupa la fracción que declara el propio dato. */
  cardWidth(certification: Certification): number {
    return this.viewport.isMobileOrTablet()
      ? this.contentWidth()
      : this.contentWidth() * certification.imageSize;
  }

  /** 550 ms repartidos entre todas las tarjetas, como el controller original. */
  protected stagger(index: number): number {
    return (550 / Math.max(this.certifications().length, 1)) * index;
  }

  protected open(url: string): void {
    openExternalLink(url);
  }
}
