import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Project } from '../../../../domain/entities';
import { ViewportService } from '../../../../core/layout/viewport.service';
import { LanguageStore } from '../../../state/language.store';
import { BubbleButtonComponent } from '../bubble-button/bubble-button.component';

const START_WIDTH_OF_BUTTON_SM = 40;
const TARGET_WIDTH_SM = 160;

/** Port de `ProjectItemSm`: la tarjeta apilada que se usa en móvil. */
@Component({
  selector: 'app-project-item-sm',
  imports: [BubbleButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(mouseenter)': 'hovered.set(true)',
    '(mouseleave)': 'hovered.set(false)',
    // Toda la tarjeta abre el proyecto; el clic del botón sube hasta aquí.
    '(click)': 'opened.emit()',
    '[class.is-hovered]': 'hovered()',
  },
  templateUrl: './project-item-sm.component.html',
  styleUrl: './project-item-sm.component.scss',
})
export class ProjectItemSmComponent {
  readonly project = input.required<Project>();
  readonly projectNumber = input.required<string>();

  readonly opened = output<void>();

  protected readonly viewport = inject(ViewportService);
  protected readonly i18n = inject(LanguageStore);
  protected readonly hovered = signal(false);

  protected readonly buttonStartWidth = START_WIDTH_OF_BUTTON_SM;
  protected readonly buttonTargetWidth = TARGET_WIDTH_SM;

  protected readonly coverHeight = computed(() => this.viewport.assignHeight(0.3));
  protected readonly coverWidth = computed(() => this.viewport.assignWidth(0.9));
  protected readonly blockHeight = computed(() => this.viewport.assignHeight(0.3));
  protected readonly blockWidth = computed(() => this.viewport.assignWidth(0.8));
  /** El bloque de color se ancla a media portada. */
  protected readonly blockTop = computed(() => this.coverHeight() / 2);
  protected readonly stackHeight = computed(
    () => this.coverHeight() + (this.blockHeight() - this.blockTop()),
  );

  protected readonly indicatorWidth = computed(() => this.viewport.assignWidth(0.12));
  protected readonly numberSize = computed(() => (this.hovered() ? 18 : 16));
  protected readonly leadingTop = computed(() => (26 - this.numberSize()) / 2.5);
  protected readonly indicatorTop = computed(() => this.numberSize() / 2.5);
}
