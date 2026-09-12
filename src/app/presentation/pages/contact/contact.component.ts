import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { AppRoute } from '../../../domain/entities';
import { SendContactMessageUseCase } from '../../../domain/usecases';
import { ViewportService } from '../../../core/layout/viewport.service';
import { LanguageStore } from '../../state/language.store';
import { PageMetricsService } from '../../state/page-metrics.service';
import { PageWrapperComponent } from '../../layout/page-wrapper/page-wrapper.component';
import { SimpleFooterComponent } from '../../layout/simple-footer/simple-footer.component';
import { OutlineButtonComponent } from '../../shared/components/outline-button/outline-button.component';
import { SlideBoxTextComponent } from '../../shared/components/slide-box-text/slide-box-text.component';
import { SlideUpComponent } from '../../shared/components/slide-up/slide-up.component';
import { TextFieldComponent } from '../../shared/components/text-field/text-field.component';

const EMAIL_PATTERN = /^[\w.!#$%&'*+/=?^`{|}~-]+@[\w-]+(?:\.[\w-]+)+$/;

type FieldName = 'name' | 'email' | 'subject' | 'message';

/**
 * Port de `ContactPage`.
 *
 * Cada campo se valida al escribir y muestra su mensaje encima, igual que el
 * original. Al enviar se abre el cliente de correo del visitante con el mensaje
 * ya redactado.
 */
@Component({
  selector: 'app-contact',
  imports: [
    PageWrapperComponent,
    SimpleFooterComponent,
    OutlineButtonComponent,
    SlideBoxTextComponent,
    SlideUpComponent,
    TextFieldComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  protected readonly route = AppRoute.contact;
  protected readonly viewport = inject(ViewportService);
  protected readonly metrics = inject(PageMetricsService);
  protected readonly i18n = inject(LanguageStore);

  private readonly sendMessage = inject(SendContactMessageUseCase);

  protected readonly entered = signal(false);

  protected readonly values = signal<Record<FieldName, string>>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  /** Un campo solo muestra error después de que el visitante lo toque. */
  protected readonly touched = signal<Record<FieldName, boolean>>({
    name: false,
    email: false,
    subject: false,
    message: false,
  });

  protected readonly valid = computed(() => {
    const v = this.values();
    return {
      name: v.name.trim().length > 0,
      email: EMAIL_PATTERN.test(v.email.trim()),
      subject: v.subject.trim().length > 0,
      message: v.message.trim().length > 0,
    };
  });

  protected readonly isFormValid = computed(() =>
    Object.values(this.valid()).every(Boolean),
  );

  /** El área de contenido ocupa el 60 % de la pantalla en escritorio. */
  protected readonly contentWidth = computed(() =>
    this.viewport.responsive({
      xs: this.viewport.assignWidth(0.8),
      lg: this.viewport.assignWidth(0.6),
    }),
  );
  protected readonly paddingRight = computed(() =>
    this.viewport.responsive({
      xs: this.viewport.assignWidth(0.1),
      lg: this.viewport.assignWidth(0.25),
    }),
  );
  protected readonly paddingTop = computed(() =>
    this.viewport.responsive({
      xs: this.viewport.assignHeight(0.25),
      lg: this.viewport.assignHeight(0.3),
    }),
  );
  protected readonly buttonWidth = computed(() =>
    this.viewport.responsive({
      xs: this.contentWidth() * 0.6,
      lg: this.contentWidth() * 0.25,
    }),
  );
  protected readonly headingSize = computed(() =>
    this.viewport.responsive({ xs: 40, lg: 60 }),
  );
  protected readonly bodySize = computed(() =>
    this.viewport.responsive({ xs: 16, lg: 18 }),
  );

  protected update(field: FieldName, value: string): void {
    this.values.update((current) => ({ ...current, [field]: value }));
    this.touched.update((current) => ({ ...current, [field]: true }));
  }

  protected showError(field: FieldName): boolean {
    return this.touched()[field] && !this.valid()[field];
  }

  protected async submit(): Promise<void> {
    this.touched.set({ name: true, email: true, subject: true, message: true });
    if (!this.isFormValid()) {
      return;
    }

    await this.sendMessage.execute(this.values());
  }
}
