import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { AssetPath } from '../../../../data/datasources/local/asset-paths';
import { TintedIconComponent } from '../tinted-icon/tinted-icon.component';

/** Port de `AppLogo`: el monograma teñido con el color de letra. */
@Component({
  selector: 'app-logo',
  imports: [TintedIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-tinted-icon
      [src]="logoSrc"
      [color]="color()"
      [width]="size()"
      [height]="size()"
    />
  `,
  styles: [':host { display: inline-flex; align-items: center; }'],
})
export class AppLogoComponent {
  readonly color = input('var(--c-letter)');
  /** El logo es cuadrado (609×609); el original lo dibuja a 60 px de alto. */
  readonly size = input(60);

  protected readonly logoSrc = AssetPath.logo;
}
