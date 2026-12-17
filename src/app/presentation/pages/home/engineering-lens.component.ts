import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { LocalizedText, Project } from '../../../domain/entities';
import { prefersReducedMotion } from '../../../core/utils/motion';
import { LanguageStore } from '../../state/language.store';
import { CommandService } from '../../shared/interactive/command.service';
import { TiltDirective } from '../../shared/directives/pointer-effects.directive';

type LensId = 'fullstack' | 'frontend' | 'mobile' | 'embedded' | 'leadership';
type Token = 'key' | 'str' | 'num' | 'punct' | 'comment' | 'plain';
type Segment = readonly [Token, string];

interface Lens {
  readonly id: LensId;
  readonly label: LocalizedText;
  readonly file: string;
  readonly summary: LocalizedText;
  readonly fields: ReadonlyArray<readonly [string, string | number | readonly string[] | LocalizedText]>;
  readonly projects: readonly string[];
}

const LENSES: readonly Lens[] = [
  {
    id: 'fullstack',
    label: { en: 'Full stack', es: 'Full stack' },
    file: 'fullstack.ts',
    summary: {
      en: 'From the data model to the last pixel: I design the API, build the clients and deploy them.',
      es: 'Del modelo de datos al último pixel: diseño la API, construyo los clientes y los despliego.',
    },
    fields: [
      ['frontend', ['Angular', 'Flutter', 'React']],
      ['backend', ['Node.js', 'TypeScript', 'Express', 'Prisma', 'AWS Lambda']],
      ['data', ['MySQL', 'MongoDB', 'S3']],
      ['infra', ['DigitalOcean', 'Nginx', 'PM2', 'GitHub Actions']],
      ['biggestApi', { en: '215 endpoints, migrated JS → TS live', es: '215 endpoints, migrada de JS a TS en vivo' }],
    ],
    projects: ['refac', 'arse-polizas-juridicas', 'autocare'],
  },
  {
    id: 'frontend',
    label: { en: 'Frontend', es: 'Frontend' },
    file: 'frontend.ts',
    summary: {
      en: 'Interfaces people use under pressure: on the shop floor, at a customer’s door, or signing a contract.',
      es: 'Interfaces que la gente usa bajo presión: en piso de planta, en la puerta del cliente o firmando un contrato.',
    },
    fields: [
      ['frameworks', ['Angular', 'React', 'Flutter Web']],
      ['patterns', ['Signals', 'Clean Architecture', 'Design Systems']],
      ['craft', ['Three.js', 'Framer Motion', 'Tailwind CSS']],
      ['quality', { en: 'Vitest, stress tests, output parity', es: 'Vitest, pruebas de estrés, paridad de salida' }],
      ['i18n', ['es', 'en']],
    ],
    projects: ['arse-polizas-juridicas', 'refac', 'noumi'],
  },
  {
    id: 'mobile',
    label: { en: 'Mobile', es: 'Móvil' },
    file: 'mobile.dart',
    summary: {
      en: 'Flutter apps published on Google Play and the App Store, built to keep working offline.',
      es: 'Apps Flutter publicadas en Google Play y App Store, hechas para seguir funcionando sin señal.',
    },
    fields: [
      ['framework', ['Flutter', 'Dart']],
      ['state', ['BLoC', 'freezed', 'get_it']],
      ['architecture', 'Clean Architecture'],
      ['offline', { en: 'local-first sync with reconciliation', es: 'sincronización local primero con reconciliación' }],
      ['publishedApps', 4],
    ],
    projects: ['lulunet-ventas', 'noumi', 'leanceaf', 'leanceprev', 'autocare'],
  },
  {
    id: 'embedded',
    label: { en: 'Embedded', es: 'Embebidos' },
    file: 'embedded.c',
    summary: {
      en: 'Embedded systems engineer by training: I am comfortable where software meets hardware.',
      es: 'Ingeniero en sistemas embebidos de formación: me muevo cómodo donde el software toca el hardware.',
    },
    fields: [
      ['languages', ['Embedded C', 'Python', 'C++']],
      ['platforms', ['Raspberry Pi', 'Embedded Linux', 'Microcontrollers']],
      ['systems', ['RTOS', 'IoT', 'Wireless protocols']],
      ['hardware', ['PCB Design', 'Digital system design']],
      ['inProduction', { en: 'RPA on Raspberry Pi at Bosch', es: 'RPA sobre Raspberry Pi en Bosch' }],
    ],
    projects: ['bosch-ss', 'leanceaf', 'bosch-inv'],
  },
  {
    id: 'leadership',
    label: { en: 'Leadership', es: 'Liderazgo' },
    file: 'delivery.md',
    summary: {
      en: 'I turn requirements into a plan, a plan into releases, and processes into something that runs better.',
      es: 'Convierto requerimientos en un plan, el plan en entregas y los procesos en algo que funciona mejor.',
    },
    fields: [
      ['flow', { en: 'requirements → plan → delivery', es: 'requerimientos → plan → entrega' }],
      ['ledProjects', { en: '2 strategic projects at Bosch', es: '2 proyectos estratégicos en Bosch' }],
      ['workshops', ['Querétaro', 'Florence, USA']],
      ['method', ['Lean / BPS', 'Continuous improvement']],
      ['result', { en: '−2 days of processing time', es: '−2 días de tiempo de proceso' }],
    ],
    projects: ['bosch-inv', 'arse-polizas-juridicas', 'refac'],
  },
];

const T = {
  eyebrow: { en: 'Interactive profile', es: 'Perfil interactivo' },
  title: { en: 'Pick how you want to meet me.', es: 'Elige cómo quieres conocerme.' },
  proof: { en: 'Projects that prove it', es: 'Proyectos que lo demuestran' },
  years: { en: 'years shipping software', es: 'años entregando software' },
  apps: { en: 'apps published on stores', es: 'apps publicadas en tiendas' },
  projects: { en: 'own projects built', es: 'proyectos propios construidos' },
  systems: { en: 'systems I maintain', es: 'sistemas a los que doy mantenimiento' },
  hint: { en: 'Press ⌘K or type / to search · ` opens a terminal', es: 'Presiona ⌘K o escribe / para buscar · ` abre una terminal' },
} satisfies Record<string, LocalizedText>;

/**
 * Sección "elige cómo conocerme": cada perfil escribe su ficha como código y
 * resalta los proyectos que la respaldan. Abajo, cifras que cuentan solas al
 * entrar en pantalla.
 */
@Component({
  selector: 'app-engineering-lens',
  imports: [TiltDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './engineering-lens.component.html',
  styleUrl: './engineering-lens.component.scss',
})
export class EngineeringLensComponent {
  /** Arranca la escritura y los contadores cuando la sección se ve. */
  readonly play = input(false);
  readonly sideMargin = input(0);

  protected readonly i18n = inject(LanguageStore);
  private readonly commands = inject(CommandService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly lenses = LENSES;
  protected readonly activeId = signal<LensId>('fullstack');
  protected readonly active = computed(() => LENSES.find((lens) => lens.id === this.activeId())!);
  private readonly typed = signal(0);

  protected readonly code = computed(() => this.render(this.active()));
  private readonly totalChars = computed(() => this.code().reduce((sum, line) => sum + lineLength(line) + 1, 0));

  /** Líneas recortadas a lo que ya "se escribió". */
  protected readonly visibleCode = computed(() => {
    let budget = this.typed();
    return this.code().map((line) => {
      const out: Segment[] = [];
      for (const [token, text] of line) {
        if (budget <= 0) break;
        out.push([token, text.slice(0, budget)]);
        budget -= text.length;
      }
      budget -= 1;
      return out;
    });
  });
  protected readonly typing = computed(() => this.typed() < this.totalChars());

  protected readonly proof = computed<readonly Project[]>(() => {
    const all = this.commands.projects();
    return this.active().projects
      .map((id) => all.find((project) => project.routeId === id))
      .filter((project): project is Project => !!project);
  });

  protected readonly stats = computed(() => [
    { value: new Date().getFullYear() - 2022, suffix: '+', label: this.t('years') },
    { value: Math.max(this.commands.projects().length, 10), suffix: '+', label: this.t('projects') },
    { value: 20, suffix: '+', label: this.t('systems') },
    { value: 4, suffix: '', label: this.t('apps') },
  ]);
  protected readonly counted = signal(0);

  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    // Reescribe la ficha cada vez que cambia el perfil o el idioma.
    effect(() => {
      this.code();
      if (!this.play()) return;
      this.typeOut();
    });

    effect(() => {
      if (!this.play()) return;
      this.countUp();
    });

    this.destroyRef.onDestroy(() => clearInterval(this.timer));
  }

  protected t(key: keyof typeof T): string {
    return T[key][this.i18n.language()];
  }

  protected label(lens: Lens): string {
    return lens.label[this.i18n.language()];
  }

  protected select(id: LensId): void {
    this.activeId.set(id);
  }

  protected open(project: Project): void {
    this.commands.openProject(project.routeId);
  }

  protected statValue(value: number): number {
    return Math.round(value * this.counted());
  }

  private typeOut(): void {
    clearInterval(this.timer);
    if (prefersReducedMotion()) {
      this.typed.set(Number.MAX_SAFE_INTEGER);
      return;
    }
    this.typed.set(0);
    const total = this.totalChars();
    // Unos 700 ms sin importar el largo: rápido, pero se nota que "escribe".
    const step = Math.max(2, Math.ceil(total / 45));
    this.timer = setInterval(() => {
      const next = this.typed() + step;
      this.typed.set(next);
      if (next >= total) clearInterval(this.timer);
    }, 16);
  }

  private countUp(): void {
    if (prefersReducedMotion()) {
      this.counted.set(1);
      return;
    }
    const start = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      this.counted.set(1 - (1 - progress) ** 3);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  private render(lens: Lens): Segment[][] {
    const language = this.i18n.language();
    const lines: Segment[][] = [
      [['comment', `// ${lens.summary[language]}`]],
      [['key', 'export const '], ['plain', 'daniel'], ['punct', ' = {']],
    ];
    for (const [key, raw] of lens.fields) {
      const value = typeof raw === 'object' && !Array.isArray(raw) ? (raw as LocalizedText)[language] : raw;
      const line: Segment[] = [['plain', `  ${key}`], ['punct', ': ']];
      if (Array.isArray(value)) {
        line.push(['punct', '[']);
        value.forEach((item, index) => {
          line.push(['str', `'${item}'`]);
          if (index < value.length - 1) line.push(['punct', ', ']);
        });
        line.push(['punct', ']']);
      } else if (typeof value === 'number') {
        line.push(['num', String(value)]);
      } else {
        line.push(['str', `'${value}'`]);
      }
      line.push(['punct', ',']);
      lines.push(line);
    }
    lines.push([['punct', '} '], ['key', 'as const'], ['punct', ';']]);
    return lines;
  }
}

function lineLength(line: readonly Segment[]): number {
  return line.reduce((sum, [, text]) => sum + text.length, 0);
}
