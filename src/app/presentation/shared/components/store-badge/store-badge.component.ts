import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/** Port de `_StoreBadgeButton`: los botones de Google Play y App Store. */
@Component({
  selector: 'app-store-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button type="button" class="badge" (click)="pressed.emit()">
      @if (store() === 'play') {
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M3 20.5V3.5c0-.6.3-1.1.8-1.3l9.9 9.8-9.9 9.8c-.5-.2-.8-.7-.8-1.3zm13.8-6.9l-2.3-2.3 2.3-2.3 2.8 1.6c.7.4.7 1.4 0 1.8l-2.8 1.2zM5.3 2.1l9.6 5.5-2.2 2.2L5.3 2.1zm0 19.8l7.4-7.7 2.2 2.2-9.6 5.5z"
          />
        </svg>
      } @else {
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M16.4 12.8c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.7.8-3.4.8-.7 0-1.8-.8-2.9-.8-1.5 0-2.9.9-3.7 2.2-1.6 2.7-.4 6.8 1.1 9 .7 1.1 1.6 2.3 2.8 2.3 1.1 0 1.5-.7 2.9-.7 1.3 0 1.7.7 2.9.7 1.2 0 2-1.1 2.7-2.2.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.3-.9-2.3-3.7zM14.2 5.6c.6-.8 1-1.8.9-2.9-.9 0-2 .6-2.6 1.4-.6.7-1.1 1.8-.9 2.8 1 .1 2-.5 2.6-1.3z"
          />
        </svg>
      }
      <span class="labels">
        <span class="subtitle">{{ subtitle() }}</span>
        <span class="title">{{ title() }}</span>
      </span>
    </button>
  `,
  styleUrl: './store-badge.component.scss',
})
export class StoreBadgeComponent {
  readonly store = input.required<'play' | 'appstore'>();
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();

  readonly pressed = output<void>();
}
