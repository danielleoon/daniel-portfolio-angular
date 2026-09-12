import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AppRoute } from '../../../domain/entities';
import { LanguageStore } from '../../state/language.store';
import { PageMetricsService } from '../../state/page-metrics.service';
import { PageTransitionStore } from '../../state/page-transition.store';
import { PageWrapperComponent } from '../../layout/page-wrapper/page-wrapper.component';
import { AnimatedFooterComponent } from '../../layout/animated-footer/animated-footer.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

/**
 * Port de `PrivacyPolicyPage`.
 *
 * El texto se conserva literal del sitio original (está redactado en inglés y
 * arrastra datos de la plantilla en la que se basaba el portafolio).
 */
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

  protected readonly entered = signal(false);

  protected readonly sections = [
    {
      title: 'Privacy Policy',
      body: 'Thank you for using any of the following apps: Drop, Flutter Catalog, Login Catalog, FoodyBite, and Roam. We respect your privacy and want to be transparent about how we handle your personal information.',
    },
    {
      title: 'Information Collection',
      body: 'We want to assure you that we do not collect any personally identifiable information from our users. We do not request, store, or have access to any data that could be used to identify you personally.',
    },
    {
      title: 'Usage Information',
      body: 'While you use Drop, Flutter Catalog, Login Catalog, FoodyBite, and Roam, we do not track your activities or gather any usage information. Your interactions with the apps remain entirely anonymous.',
    },
    {
      title: 'Third-Party Services',
      body: 'Our apps do not integrate with any third-party services that collect user data. We prioritize your privacy and aim to provide a secure and enjoyable experience without compromising your personal information.',
    },
    {
      title: 'Contact',
      body: 'If you have any questions or concerns regarding our privacy policy, please feel free to contact us at davidcobbina47@gmail.com.\nThank you for trusting us with your privacy.',
    },
  ];

  protected goToContact(): void {
    this.transitions.markNavigated();
    void this.router.navigateByUrl(AppRoute.contact);
  }
}
