import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/**
 * Port de `AeriumTextFormField`: campo con subrayado, mensaje de error encima y
 * fondo verde claro cuando ya tiene un valor válido.
 */
@Component({
  selector: 'app-text-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-filled]': 'filled()',
    '[class.has-error]': 'hasError()',
  },
  template: `
    <span class="error" [class.is-visible]="hasError()">{{ errorText() }}</span>

    @if (multiline()) {
      <textarea
        [value]="value()"
        [placeholder]="placeholder()"
        [attr.aria-label]="placeholder()"
        rows="6"
        (input)="onInput($event)"
      ></textarea>
    } @else {
      <input
        [type]="type()"
        [value]="value()"
        [placeholder]="placeholder()"
        [attr.aria-label]="placeholder()"
        (input)="onInput($event)"
      />
    }
  `,
  styleUrl: './text-field.component.scss',
})
export class TextFieldComponent {
  readonly value = input('');
  readonly placeholder = input('');
  readonly errorText = input('');
  readonly hasError = input(false);
  readonly filled = input(false);
  readonly multiline = input(false);
  readonly type = input<'text' | 'email'>('text');

  readonly valueChange = output<string>();

  protected onInput(event: Event): void {
    this.valueChange.emit((event.target as HTMLInputElement | HTMLTextAreaElement).value);
  }
}
