import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { LanguageStore } from '../../state/language.store';
import { ThemeStore } from '../../state/theme.store';

/**
 * Interruptor de tema: un sol que se convierte en luna. El círculo central se
 * agranda y una "mordida" lo recorta mientras los rayos se recogen.
 */
@Component({
  selector: 'app-theme-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      class="toggle"
      [class.is-dark]="theme.isDark()"
      [style.color]="color() || null"
      [attr.aria-label]="label()"
      [attr.title]="label()"
      [attr.aria-pressed]="theme.isDark()"
      (click)="theme.toggle()"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <mask id="theme-toggle-bite">
          <rect x="0" y="0" width="24" height="24" fill="#fff" />
          <circle class="bite" cx="24" cy="4" r="9" fill="#000" />
        </mask>
        <circle class="core" cx="12" cy="12" r="5" mask="url(#theme-toggle-bite)" />
        <g class="rays">
          @for (angle of rays; track angle) {
            <line x1="12" y1="2.5" x2="12" y2="4.5" [attr.transform]="'rotate(' + angle + ' 12 12)'" />
          }
        </g>
      </svg>
    </button>
  `,
  styles: `
    :host { display: inline-flex; }
    .toggle {
      display: grid; place-items: center; width: var(--toggle-size, 40px); height: var(--toggle-size, 40px); padding: 0;
      border: 1px solid var(--toggle-border, currentColor); border-radius: 50%; background: transparent; cursor: pointer; color: inherit;
      transition: border-color 200ms ease, transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .toggle:hover { border-color: currentColor; transform: rotate(-12deg); }
    .toggle:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
    svg { width: 20px; height: 20px; overflow: visible; }
    .core { fill: currentColor; transition: r 500ms cubic-bezier(0.22, 1, 0.36, 1); }
    .bite { transition: cx 500ms cubic-bezier(0.22, 1, 0.36, 1), cy 500ms cubic-bezier(0.22, 1, 0.36, 1); }
    .rays { stroke: currentColor; stroke-width: 2; stroke-linecap: round; transform-origin: 12px 12px; transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease; }
    .is-dark .core { r: 8px; }
    .is-dark .bite { cx: 17px; cy: 7px; }
    .is-dark .rays { opacity: 0; transform: rotate(90deg) scale(0.5); }
  `,
})
export class ThemeToggleComponent {
  /** Color propio; si se omite, hereda el del contenedor. */
  readonly color = input('');

  protected readonly theme = inject(ThemeStore);
  private readonly i18n = inject(LanguageStore);
  protected readonly rays = [0, 45, 90, 135, 180, 225, 270, 315];

  protected label(): string {
    const es = this.i18n.language() === 'es';
    return this.theme.isDark() ? (es ? 'Cambiar a tema claro' : 'Switch to light theme') : es ? 'Cambiar a tema oscuro' : 'Switch to dark theme';
  }
}
