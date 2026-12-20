import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { LocalizedText } from '../../../domain/entities';
import { ViewportService } from '../../../core/layout/viewport.service';
import { prefersReducedMotion } from '../../../core/utils/motion';
import { LanguageStore } from '../../state/language.store';

interface Step {
  readonly title: LocalizedText;
  readonly body: LocalizedText;
  readonly tags: readonly (string | LocalizedText)[];
}

const STEPS: readonly Step[] = [
  {
    title: { en: 'Understand', es: 'Entender' },
    body: {
      en: 'I sit with the people who will use it. Requirements become user flows and acceptance criteria before any code exists.',
      es: 'Me siento con quien lo va a usar. Los requerimientos se vuelven flujos de usuario y criterios de aceptación antes de escribir código.',
    },
    tags: [
      { en: 'Requirements', es: 'Requerimientos' },
      { en: 'User flows', es: 'Flujos de usuario' },
      { en: 'Scope', es: 'Alcance' },
    ],
  },
  {
    title: { en: 'Design', es: 'Diseñar' },
    body: {
      en: 'Architecture first: domain, data and presentation layers, API contracts and the data model, so the team can build in parallel.',
      es: 'Primero la arquitectura: capas de dominio, datos y presentación, contratos de API y modelo de datos, para que el equipo avance en paralelo.',
    },
    tags: [
      'Clean Architecture',
      { en: 'API contracts', es: 'Contratos de API' },
      { en: 'Data model', es: 'Modelo de datos' },
    ],
  },
  {
    title: { en: 'Build', es: 'Construir' },
    body: {
      en: 'Flutter and Angular on the front, TypeScript and serverless AWS behind. Typed end to end and covered by tests where it matters.',
      es: 'Flutter y Angular al frente, TypeScript y AWS serverless detrás. Tipado de punta a punta y con pruebas donde importa.',
    },
    tags: ['Flutter', 'Angular', 'AWS', { en: 'Tests', es: 'Pruebas' }],
  },
  {
    title: { en: 'Ship', es: 'Entregar' },
    body: {
      en: 'Separate environments, repeatable deploys with backups and store releases. Done means in production, not on my machine.',
      es: 'Entornos separados, despliegues repetibles con respaldo y publicación en tiendas. Terminado es en producción, no en mi máquina.',
    },
    tags: ['CI/CD', 'App Store', 'Google Play'],
  },
  {
    title: { en: 'Improve', es: 'Mejorar' },
    body: {
      en: 'I keep more than 20 systems running. Every incident and every request is a chance to simplify a flow for the next person.',
      es: 'Doy mantenimiento a más de 20 sistemas. Cada incidencia y cada solicitud es una oportunidad de simplificar un flujo para el siguiente.',
    },
    tags: [
      { en: 'Continuous improvement', es: 'Mejora continua' },
      'Lean',
      { en: 'Maintenance', es: 'Mantenimiento' },
    ],
  },
];

/** Fracción del recorrido que se queda quieta al inicio y al final. */
const HOLD = 0.1;

const T = {
  eyebrow: { en: 'How I work', es: 'Cómo trabajo' },
  title: { en: 'From the first meeting to production.', es: 'De la primera reunión a producción.' },
} satisfies Record<string, LocalizedText>;

/**
 * El proceso de trabajo como un recorrido horizontal.
 *
 * En escritorio la sección se fija en pantalla y el scroll vertical desplaza
 * las tarjetas hacia los lados; una barra marca el avance y la tarjeta activa
 * se ilumina. En móvil o con movimiento reducido es una lista vertical normal.
 */
@Component({
  selector: 'app-process-track',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="process"
      #section
      [class.is-pinned]="pinned()"
      [style.height]="pinned() ? steps.length * 75 + 'vh' : null"
    >
      <div class="sticky">
        <header class="head" [style.padding-left.px]="sideMargin()" [style.padding-right.px]="sideMargin()">
          <p class="eyebrow">{{ t('eyebrow') }}</p>
          <h2 class="title">{{ t('title') }}</h2>
          <div class="progress"><span class="progress__fill" #fill></span></div>
        </header>
        <div class="viewport">
          <ol class="track" #track [style.padding-left.px]="sideMargin()" [style.padding-right.px]="sideMargin()">
            @for (step of steps; track $index; let i = $index) {
              <li class="card" [class.is-active]="i === active()">
                <span class="card__index">0{{ i + 1 }}</span>
                <h3 class="card__title">{{ step.title[lang()] }}</h3>
                <p class="card__body">{{ step.body[lang()] }}</p>
                <ul class="card__tags">
                  @for (tag of step.tags; track $index) {
                    <li>{{ label(tag) }}</li>
                  }
                </ul>
              </li>
            }
          </ol>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .process { position: relative; }
    .sticky { padding: 40px 0; }
    .is-pinned .sticky { position: sticky; top: 0; height: 100vh; display: flex; flex-direction: column; justify-content: center; overflow: hidden; }
    .eyebrow { margin: 0; font: 600 12px/1 'VisueltPro', sans-serif; letter-spacing: 3px; text-transform: uppercase; color: var(--c-grey-500); }
    .title { margin: 14px 0 0; font: 700 clamp(30px, 4vw, 52px)/1.1 'VisueltPro', sans-serif; letter-spacing: -0.02em; color: var(--c-letter); }
    .progress { position: relative; height: 2px; margin-top: 28px; max-width: 420px; border-radius: 2px; background: rgb(var(--ink) / 0.1); overflow: hidden; }
    .progress__fill { position: absolute; inset: 0; background: var(--c-letter); transform-origin: left; transform: scaleX(0); }
    .viewport { margin-top: 48px; }
    .track { position: relative; display: flex; gap: 24px; margin: 0; padding: 0; list-style: none; will-change: transform; }
    .process:not(.is-pinned) .track { flex-direction: column; }
    .card {
      flex: none; width: min(440px, 78vw); min-height: 320px; padding: 32px;
      display: flex; flex-direction: column; gap: 16px;
      border: 1px solid rgb(var(--ink) / 0.1); border-radius: 24px;
      background: rgb(var(--paper) / 0.92);
      opacity: 0.62; transform: scale(0.97);
      transition: opacity 500ms ease, transform 600ms cubic-bezier(0.22, 1, 0.36, 1), border-color 400ms ease, box-shadow 500ms ease;
    }
    .process:not(.is-pinned) .card { width: auto; min-height: 0; opacity: 1; transform: none; }
    .card.is-active { opacity: 1; transform: none; border-color: rgb(var(--ink) / 0.3); background: rgb(var(--paper)); box-shadow: 0 40px 80px -50px rgb(0 0 0 / 0.45); }
    .card__index { font: 500 13px/1 ui-monospace, SFMono-Regular, Menlo, monospace; color: var(--c-grey-500); }
    .card__title { margin: 0; font: 700 34px/1.1 'VisueltPro', sans-serif; letter-spacing: -0.02em; color: var(--c-letter); }
    .card__body { margin: 0; font: 300 17px/1.7 'VisueltPro', sans-serif; color: var(--c-grey-750); }
    .card__tags { display: flex; flex-wrap: wrap; gap: 8px; margin: auto 0 0; padding: 0; list-style: none; }
    @media (max-height: 820px) {
      .is-pinned .viewport { margin-top: 28px; }
      .is-pinned .card { min-height: 0; padding: 26px; gap: 12px; }
      .is-pinned .card__title { font-size: 28px; }
      .is-pinned .card__body { font-size: 15px; line-height: 1.6; }
      .is-pinned .progress { margin-top: 20px; }
    }
    .card__tags li { padding: 7px 12px; border-radius: 100px; border: 1px solid rgb(var(--ink) / 0.12); font: 400 13px/1 'VisueltPro', sans-serif; color: var(--c-grey-700); }
  `,
})
export class ProcessTrackComponent {
  readonly sideMargin = input(0);

  protected readonly steps = STEPS;
  protected readonly active = signal(0);

  private readonly i18n = inject(LanguageStore);
  private readonly viewport = inject(ViewportService);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private readonly section = viewChild.required<ElementRef<HTMLElement>>('section');
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  private readonly fill = viewChild.required<ElementRef<HTMLElement>>('fill');
  private readonly motion = signal(true);

  protected readonly lang = this.i18n.language;
  protected readonly pinned = computed(() => this.motion() && !this.viewport.isMobile());

  constructor() {
    afterNextRender(() => {
      this.motion.set(!prefersReducedMotion());
      const section = this.section().nativeElement;
      const track = this.track().nativeElement;
      const fill = this.fill().nativeElement;
      let frame = 0;
      let distance = 0;
      let listening = false;

      // El ancho del recorrido solo cambia con el tamaño: se mide aparte.
      const measure = () => {
        // scrollWidth no incluye el padding final en un contenedor flex, así que la
        // última tarjeta quedaba pegada al borde: se mide su orilla real.
        const last = track.lastElementChild as HTMLElement | null;
        const end = last ? last.offsetLeft + last.offsetWidth + this.sideMargin() : track.scrollWidth;
        distance = Math.max(end - track.clientWidth, 0);
        onScroll();
      };

      // Escribe el avance directo en el DOM; Angular solo se entera cuando
      // cambia la tarjeta activa (cinco veces en todo el recorrido).
      const update = () => {
        frame = 0;
        if (!this.pinned()) {
          track.style.transform = '';
          fill.style.transform = 'scaleX(0)';
          return;
        }
        const rect = section.getBoundingClientRect();
        const travel = rect.height - window.innerHeight;
        const raw = -rect.top / Math.max(travel, 1);
        // Primero y último 10 % del scroll sin mover: la primera tarjeta se
        // lee antes de arrancar y la última se queda quieta antes de soltar.
        const progress = Math.min(Math.max((raw - HOLD) / (1 - HOLD * 2), 0), 1);
        track.style.transform = `translate3d(${-progress * distance}px, 0, 0)`;
        fill.style.transform = `scaleX(${progress})`;
        const active = Math.min(Math.round(progress * (STEPS.length - 1)), STEPS.length - 1);
        if (active !== this.active()) this.zone.run(() => this.active.set(active));
      };
      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };

      // Solo escucha el scroll mientras la sección está cerca de la pantalla.
      const visibility = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !listening) {
            listening = true;
            window.addEventListener('scroll', onScroll, { passive: true });
            onScroll();
          } else if (!entry.isIntersecting && listening) {
            listening = false;
            window.removeEventListener('scroll', onScroll);
            onScroll(); // deja el recorrido en su posición final
          }
        },
        { rootMargin: '200px 0px' },
      );
      const resize = new ResizeObserver(measure);

      this.zone.runOutsideAngular(() => {
        visibility.observe(section);
        resize.observe(track);
        window.addEventListener('resize', measure, { passive: true });
      });
      measure();

      this.destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        visibility.disconnect();
        resize.disconnect();
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', measure);
      });
    });
  }

  protected label(tag: string | LocalizedText): string {
    return typeof tag === 'string' ? tag : tag[this.lang()];
  }

  protected t(key: keyof typeof T): string {
    return T[key][this.lang()];
  }
}
