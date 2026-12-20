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

const START_WIDTH_OF_BUTTON = 54;
const START_WIDTH_OF_BUTTON_MD = 44;
const TARGET_WIDTH_OF_BUTTON = 200;
const TARGET_WIDTH_OF_BUTTON_MD = 160;

/**
 * Port de `ProjectItemLg`, la tarjeta ancha de proyecto.
 *
 * Todas las medidas son fracciones del viewport, igual que en Flutter, por eso
 * se calculan en TypeScript en lugar de con media queries: es lo que mantiene
 * intactas las proporciones del diseño original.
 */
@Component({
  selector: 'app-project-item-lg',
  imports: [BubbleButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(mouseenter)': 'hovered.set(true)',
    '(mouseleave)': 'hovered.set(false)',
    // Toda la tarjeta abre el proyecto; el clic del botón sube hasta aquí.
    '(click)': 'opened.emit()',
    '[class.is-hovered]': 'hovered()',
    '[style.height.px]': 'itemHeight()',
  },
  templateUrl: './project-item-lg.component.html',
  styleUrl: './project-item-lg.component.scss',
})
export class ProjectItemLgComponent {
  readonly project = input.required<Project>();
  readonly projectNumber = input.required<string>();
  readonly itemHeight = input.required<number>();
  readonly subHeight = input.required<number>();

  readonly opened = output<void>();

  protected readonly viewport = inject(ViewportService);
  protected readonly i18n = inject(LanguageStore);
  protected readonly hovered = signal(false);

  /** Alto del bloque de color bajo la portada: 80 % del alto del texto. */
  protected readonly containerHeight = computed(() => this.subHeight() * 0.8);

  protected readonly containerWidth = computed(() =>
    this.viewport.responsive({
      xs: this.viewport.assignWidth(0.25),
      lg: this.viewport.assignWidth(0.25),
      md: this.viewport.assignWidth(0.33),
      sm: this.viewport.assignWidth(0.35),
    }),
  );

  protected readonly imageWidth = computed(() => {
    const width = this.viewport.width();
    return this.viewport.responsive({
      xs: width / 2.5,
      lg: width / 4,
      md: width / 3,
      sm: width / 2.8,
    });
  });

  /** Desplazamiento del origen de la portada: produce el barrido en 3D. */
  protected readonly imageOrigin = computed(() => {
    const imageWidth = this.imageWidth();
    return this.viewport.responsive({
      xs: -imageWidth * 2.2,
      lg: -imageWidth * 1.8,
      md: -imageWidth * 2.2,
    });
  });

  protected readonly buttonWidth = computed(() =>
    this.viewport.responsive({
      xs: START_WIDTH_OF_BUTTON_MD,
      lg: START_WIDTH_OF_BUTTON,
      md: START_WIDTH_OF_BUTTON_MD,
    }),
  );

  protected readonly buttonTargetWidth = computed(() =>
    this.viewport.responsive({
      xs: TARGET_WIDTH_OF_BUTTON_MD,
      lg: TARGET_WIDTH_OF_BUTTON,
      md: TARGET_WIDTH_OF_BUTTON_MD,
    }),
  );

  /** El botón queda centrado verticalmente en la mitad del bloque de texto. */
  protected readonly buttonTop = computed(
    () => this.subHeight() / 2 - START_WIDTH_OF_BUTTON,
  );

  protected readonly coloredBlockTop = computed(
    () => this.buttonTop() + START_WIDTH_OF_BUTTON / 2,
  );

  protected readonly rightInset = computed(() => this.viewport.assignWidth(0.1));

  protected readonly titleSize = computed(() =>
    this.viewport.responsive({ xs: 24, lg: 40, md: 36, sm: 30 }),
  );

  protected readonly buttonFontSize = computed(() =>
    this.viewport.responsive({ xs: 14, lg: 16, md: 14 }),
  );

  /** La línea indicadora se alarga al pasar el ratón. */
  protected readonly indicatorWidth = computed(() =>
    this.hovered()
      ? this.viewport.assignWidth(0.18)
      : this.viewport.assignWidth(0.12),
  );

  protected readonly numberSize = computed(() => (this.hovered() ? 20 : 16));

  protected readonly leadingTop = computed(
    () => (this.titleSize() - this.numberSize()) / 2.5,
  );

  protected readonly indicatorTop = computed(() => this.numberSize() / 2.5);
}
