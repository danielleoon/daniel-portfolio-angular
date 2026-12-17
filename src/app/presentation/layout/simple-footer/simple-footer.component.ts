import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { GetSocialLinksUseCase } from '../../../domain/usecases';
import { ViewportService } from '../../../core/layout/viewport.service';
import { LanguageStore } from '../../state/language.store';
import { SocialsComponent } from '../../shared/components/socials/socials.component';

/**
 * Port de `SimpleFooterSm` / `SimpleFooterLg`: redes, copyright, crédito de
 * diseño y la firma final.
 */
@Component({
  selector: 'app-simple-footer',
  imports: [SocialsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-socials [links]="socials()" [size]="18" [color]="'var(--c-on-dark)'" />

    <div class="credits">
      <span class="copyright">© {{ year }} {{ i18n.translate('COPYRIGHT') }}</span>
    </div>

    <p class="built-with">
      <span>{{ i18n.translate('BUILT_WITH') }}</span>
      <svg class="heart" viewBox="0 0 512 512" aria-hidden="true">
        <path
          d="M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c30.4-28.3 47.6-68 47.6-109.5v-5.8c0-69.9-50.5-129.5-119.4-141C347 36.5 300.6 51.4 268 84L256 96 244 84c-32.6-32.6-79-47.5-124.6-39.9C50.5 55.6 0 115.2 0 185.1v5.8c0 41.5 17.2 81.2 47.6 109.5z"
        />
      </svg>
    </p>
  `,
  styleUrl: './simple-footer.component.scss',
})
export class SimpleFooterComponent {
  protected readonly i18n = inject(LanguageStore);
  /** Se calcula al vuelo: un año fijo delata un sitio abandonado. */
  protected readonly year = new Date().getFullYear();
  protected readonly viewport = inject(ViewportService);
  private readonly getSocialLinks = inject(GetSocialLinksUseCase);

  protected readonly socials = computed(() =>
    this.getSocialLinks.execute(this.i18n.language()),
  );
}
