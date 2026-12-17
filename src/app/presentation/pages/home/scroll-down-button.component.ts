import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AssetPath } from '../../../data/datasources/local/asset-paths';
import { LanguageStore } from '../../state/language.store';
import { TintedIconComponent } from '../../shared/components/tinted-icon/tinted-icon.component';

/** Port de `ScrollDownButton`: el rótulo vertical con la flecha del hero. */
@Component({
  selector: 'app-scroll-down-button',
  imports: [TintedIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="label">{{ i18n.translate('SCROLL_DOWN').toUpperCase() }}</span>
    <app-tinted-icon [src]="arrowSrc" [color]="'var(--c-letter)'" [width]="24" [height]="24" />
  `,
  styleUrl: './scroll-down-button.component.scss',
})
export class ScrollDownButtonComponent {
  protected readonly i18n = inject(LanguageStore);
  protected readonly arrowSrc = AssetPath.arrowDown;
}
