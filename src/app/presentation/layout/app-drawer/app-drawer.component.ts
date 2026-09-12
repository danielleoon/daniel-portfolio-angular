import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { LanguageCode } from '../../../domain/entities';
import {
  DownloadResumeUseCase,
  GetMenuItemsUseCase,
  GetSocialLinksUseCase,
} from '../../../domain/usecases';
import { LanguageStore } from '../../state/language.store';
import { AppLogoComponent } from '../../shared/components/app-logo/app-logo.component';
import { NavItemComponent } from '../../shared/components/nav-item/nav-item.component';
import { SocialsComponent } from '../../shared/components/socials/socials.component';

/**
 * Port de `AppDrawer`.
 *
 * Los elementos del menú entran escalonados desde la derecha con los mismos
 * tiempos del original: 50 ms de retardo inicial y 50 ms entre elementos, cada
 * uno deslizándose durante 400 ms.
 */
@Component({
  selector: 'app-drawer',
  imports: [AppLogoComponent, NavItemComponent, SocialsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-open]': 'open()',
  },
  templateUrl: './app-drawer.component.html',
  styleUrl: './app-drawer.component.scss',
})
export class AppDrawerComponent {
  readonly open = input(false);
  readonly selectedRoute = input.required<string>();

  readonly closed = output<void>();
  readonly navigate = output<string>();

  protected readonly i18n = inject(LanguageStore);
  private readonly getMenuItems = inject(GetMenuItemsUseCase);
  private readonly getSocialLinks = inject(GetSocialLinksUseCase);
  private readonly downloadResume = inject(DownloadResumeUseCase);

  protected readonly menuItems = computed(() =>
    this.getMenuItems.execute(this.i18n.language()),
  );
  protected readonly socials = computed(() =>
    this.getSocialLinks.execute(this.i18n.language()),
  );

  /** Retardo de entrada del elemento `index`, en ms. */
  protected staggerDelay(index: number): number {
    return 50 + index * 50;
  }

  protected onLanguageChange(event: Event): void {
    this.i18n.set((event.target as HTMLSelectElement).value as LanguageCode);
  }

  protected onDownload(): void {
    void this.downloadResume.execute();
  }
}
