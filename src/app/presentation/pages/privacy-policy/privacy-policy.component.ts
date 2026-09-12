import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { AppRoute } from '../../../domain/entities';
import { GetPrivacyPolicyUseCase } from '../../../domain/usecases';
import { LanguageStore } from '../../state/language.store';
import { PageMetricsService } from '../../state/page-metrics.service';
import { PageTransitionStore } from '../../state/page-transition.store';
import { PageWrapperComponent } from '../../layout/page-wrapper/page-wrapper.component';
import { AnimatedFooterComponent } from '../../layout/animated-footer/animated-footer.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

/** Port de `PrivacyPolicyPage`, con el texto servido desde la capa de datos. */
@Component({
  selector: 'app-privacy-policy',
  imports: [PageWrapperComponent, AnimatedFooterComponent, PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './privacy-policy.component.html',
  styleUrl: './privacy-policy.component.scss',
})
export class PrivacyPolicyComponent {
  protected readonly route = AppRoute.privacyPolicy;
  protected readonly metrics = inject(PageMetricsService);
  protected readonly i18n = inject(LanguageStore);

  private readonly router = inject(Router);
  private readonly transitions = inject(PageTransitionStore);
  private readonly getPrivacyPolicy = inject(GetPrivacyPolicyUseCase);

  protected readonly entered = signal(false);

  protected readonly sections = computed(() =>
    this.getPrivacyPolicy.execute(this.i18n.language()),
  );

  protected goToContact(): void {
    this.transitions.markNavigated();
    void this.router.navigateByUrl(AppRoute.contact);
  }
}
