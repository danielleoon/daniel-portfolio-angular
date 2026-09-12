import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { AppRoute, TranslationKey } from '../../../domain/entities';
import { LanguageStore } from '../../state/language.store';
import { PageTransitionStore } from '../../state/page-transition.store';
import { PageWrapperComponent } from '../../layout/page-wrapper/page-wrapper.component';
import { AnimatedFooterComponent } from '../../layout/animated-footer/animated-footer.component';

/**
 * Marcador temporal para las páginas que aún no se han portado (fase 2).
 *
 * Reutiliza el mismo armazón que el resto del sitio —navbar, drawer,
 * transiciones y footer— para que la navegación funcione completa desde ya.
 */
@Component({
  selector: 'app-placeholder',
  imports: [PageWrapperComponent, AnimatedFooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-wrapper
      [selectedRoute]="selectedRoute()"
      [selectedPageName]="title()"
      (loadingDone)="entered = true"
    >
      <section class="pending">
        <h1>{{ title() }}</h1>
        <p>Esta sección se porta en la siguiente fase.</p>
        <button type="button" (click)="goHome()">← {{ i18n.translate('HOME') }}</button>
      </section>

      <app-animated-footer (contactTap)="goTo(contactRoute)" />
    </app-page-wrapper>
  `,
  styleUrl: './placeholder.component.scss',
})
export class PlaceholderComponent {
  protected entered = false;
  protected readonly contactRoute = AppRoute.contact;
  protected readonly i18n = inject(LanguageStore);

  private readonly router = inject(Router);
  private readonly transitions = inject(PageTransitionStore);
  private readonly routeData = toSignal(inject(ActivatedRoute).data, {
    initialValue: {} as Record<string, unknown>,
  });

  protected readonly selectedRoute = computed(
    () => (this.routeData()['route'] as string | undefined) ?? AppRoute.home,
  );

  protected readonly title = computed(() =>
    this.i18n.translate(
      (this.routeData()['titleKey'] as TranslationKey | undefined) ?? 'HOME',
    ),
  );

  protected goHome(): void {
    this.goTo(AppRoute.home);
  }

  protected goTo(route: string): void {
    this.transitions.markNavigated();
    void this.router.navigateByUrl(route);
  }
}
