import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  output,
  signal,
} from '@angular/core';
import { AssetPath } from '../../../data/datasources/local/asset-paths';
import { prefersReducedMotion } from '../../../core/utils/animation';
import { LanguageStore } from '../../state/language.store';
import { TintedIconComponent } from '../../shared/components/tinted-icon/tinted-icon.component';

/**
 * Port de `LoadingHomePageAnimation`, la bienvenida de la Home.
 *
 * Línea de tiempo original (ms), reproducida con animaciones CSS encadenadas:
 *   0     el logo se reduce de ×7.2 a ×4 mientras aparece      (750 ms)
 *   750   crece la línea central hasta el ancho del nombre     (2000 ms)
 *   2750  se descubren las líneas laterales y el logo se va    (750 ms)
 *   3500  los dos paneles se retraen y dejan ver la página     (750 ms)
 */
const PHASE_SCALE = 750;
const PHASE_LINE = 2000;
const PHASE_REVEAL = 750;
const PHASE_PANELS = 750;
const TOTAL = PHASE_SCALE + PHASE_LINE + PHASE_REVEAL + PHASE_PANELS;

@Component({
  selector: 'app-loading-home',
  imports: [TintedIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-finished]': 'finished()',
  },
  template: `
    <span class="panel panel--top" aria-hidden="true"></span>
    <span class="panel panel--bottom" aria-hidden="true"></span>

    <div class="stage">
      <app-tinted-icon
        class="logo"
        [src]="logoSrc"
        [color]="'var(--c-letter)'"
        [width]="100"
        [height]="100"
      />

      <div class="lines" aria-hidden="true">
        <span class="line line--left"></span>
        <span class="line line--center">
          <span class="sizer">{{ i18n.translate('DEV_NAME') }}</span>
        </span>
        <span class="line line--right"></span>
      </div>
    </div>
  `,
  styleUrl: './loading-home.component.scss',
})
export class LoadingHomeComponent implements OnInit {
  readonly done = output<void>();

  protected readonly i18n = inject(LanguageStore);
  protected readonly logoSrc = AssetPath.logo;
  protected readonly finished = signal(false);

  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    const duration = prefersReducedMotion() ? 0 : TOTAL;
    const timer = setTimeout(() => {
      this.finished.set(true);
      this.done.emit();
    }, duration);

    this.destroyRef.onDestroy(() => clearTimeout(timer));
  }
}
