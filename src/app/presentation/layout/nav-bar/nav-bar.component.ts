import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { LanguageCode, NavItem } from '../../../domain/entities';
import { GetMenuItemsUseCase, DownloadResumeUseCase } from '../../../domain/usecases';
import { ViewportService } from '../../../core/layout/viewport.service';
import { LanguageStore } from '../../state/language.store';
import { ThemeToggleComponent } from '../../shared/interactive/theme-toggle.component';
import { AppLogoComponent } from '../../shared/components/app-logo/app-logo.component';
import { NavItemComponent } from '../../shared/components/nav-item/nav-item.component';
import { MagneticDirective } from '../../shared/directives/pointer-effects.directive';
import { SlideBoxTextComponent } from '../../shared/components/slide-box-text/slide-box-text.component';

/**
 * Port de `NavBar`.
 *
 * Por encima de 768 px muestra la barra completa; por debajo, solo el logo y el
 * botón de menú que abre el drawer. El título lateral rotado se conserva.
 */
@Component({
  selector: 'app-nav-bar',
  imports: [
    ThemeToggleComponent,
    AppLogoComponent,
    NavItemComponent,
    MagneticDirective,
    SlideBoxTextComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.scss',
})
export class NavBarComponent {
  readonly selectedRoute = input.required<string>();
  readonly selectedRouteTitle = input('');
  readonly hasSideTitle = input(true);
  readonly play = input(false);
  readonly titleColor = input('var(--c-grey-600)');
  readonly selectedTitleColor = input('var(--c-letter)');
  readonly appLogoColor = input('var(--c-letter)');

  readonly navigate = output<string>();
  readonly menuTap = output<void>();

  protected readonly viewport = inject(ViewportService);
  protected readonly i18n = inject(LanguageStore);
  private readonly getMenuItems = inject(GetMenuItemsUseCase);
  private readonly downloadResume = inject(DownloadResumeUseCase);

  protected readonly menuItems = computed<readonly NavItem[]>(() =>
    this.getMenuItems.execute(this.i18n.language()),
  );

  protected onLanguageChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as LanguageCode;
    this.i18n.set(value);
  }

  protected onDownload(): void {
    void this.downloadResume.execute();
  }

  protected onNavigate(route: string): void {
    this.navigate.emit(route);
  }
}
