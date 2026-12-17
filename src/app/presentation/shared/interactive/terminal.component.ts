import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  effect,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { LocalizedText } from '../../../domain/entities';
import { DownloadResumeUseCase, GetExperienceUseCase, GetTechnologiesUseCase } from '../../../domain/usecases';
import { ContactInfo } from '../../../data/datasources/local/ui-text.datasource';
import { LanguageStore } from '../../state/language.store';
import { OverlayStore } from '../../state/overlay.store';
import { ThemeStore } from '../../state/theme.store';
import { CommandService } from './command.service';

type LineKind = 'input' | 'out' | 'muted' | 'accent' | 'error';
interface Line {
  readonly kind: LineKind;
  readonly text: string;
  /** Si la línea es un proyecto, su ruta: se puede abrir con un clic. */
  readonly route?: string;
}

const T = {
  title: { en: 'daniel@portfolio — zsh', es: 'daniel@portafolio — zsh' },
  demoHint: {
    en: 'Click a project to open it, or type: open 1 · whoami · stack web · theme · help',
    es: 'Haz clic en un proyecto para abrirlo, o escribe: open 1 · whoami · stack web · theme · help',
  },
  welcome: {
    en: 'Welcome. Type `help` to see what you can do, or `neofetch` for the short version.',
    es: 'Bienvenido. Escribe `help` para ver qué puedes hacer, o `neofetch` para la versión corta.',
  },
  help: {
    en: [
      'whoami            who I am, in one paragraph',
      'neofetch          the summary card',
      'stack [area]      tools I use: mobile, web, data, embedded, practices, leadership',
      'projects          list every project',
      'open <n|name>     open a project (e.g. `open 1`, `open refac`)',
      'experience        where I have worked',
      'contact           how to reach me',
      'cv                download my résumé',
      'lang              switch language',
      'theme [dark|light] switch the color theme',
      'clear             clean the screen',
      'exit              close the terminal',
    ].join('\n'),
    es: [
      'whoami            quién soy, en un párrafo',
      'neofetch          la ficha resumida',
      'stack [área]      lo que uso: movil, web, datos, embebidos, practicas, liderazgo',
      'projects          lista de todos los proyectos',
      'open <n|nombre>   abre un proyecto (p. ej. `open 1`, `open refac`)',
      'experience        dónde he trabajado',
      'contact           cómo contactarme',
      'cv                descarga mi CV',
      'lang              cambia el idioma',
      'theme [dark|light] cambia el tema de color',
      'clear             limpia la pantalla',
      'exit              cierra la terminal',
    ].join('\n'),
  },
  whoami: {
    en: 'José Daniel León Sánchez — software engineer from Querétaro, Mexico. Embedded systems engineer by training, full-stack by trade. I take products from requirements to production: Flutter and Angular on the front, Node.js, serverless AWS and SQL/NoSQL behind, and the process and team around them.',
    es: 'José Daniel León Sánchez — ingeniero de software en Querétaro, México. Ingeniero en sistemas embebidos de formación, full stack de oficio. Llevo productos de los requerimientos a producción: Flutter y Angular al frente, Node.js, AWS serverless y SQL/NoSQL detrás, y el proceso y el equipo alrededor.',
  },
  notFound: { en: 'command not found: ', es: 'comando no encontrado: ' },
  tryHelp: { en: 'Type `help` for the list.', es: 'Escribe `help` para ver la lista.' },
  opening: { en: 'Opening ', es: 'Abriendo ' },
  noProject: { en: 'No project matches ', es: 'Ningún proyecto coincide con ' },
  downloading: { en: 'Downloading résumé…', es: 'Descargando CV…' },
  langDone: { en: 'Language set to English.', es: 'Idioma cambiado a español.' },
  themeDark: { en: 'Dark theme on. Easier on the eyes.', es: 'Tema oscuro activado. Más amable con la vista.' },
  themeLight: { en: 'Light theme on.', es: 'Tema claro activado.' },
  sudo: {
    en: '[sudo] password for recruiter: ********\n✓ Permission granted. Next step: write to ' + ContactInfo.email,
    es: '[sudo] contraseña para reclutador: ********\n✓ Permiso concedido. Siguiente paso: escribir a ' + ContactInfo.email,
  },
  noArea: { en: 'Unknown area. Try: ', es: 'Área desconocida. Prueba: ' },
} satisfies Record<string, LocalizedText>;

const STACK_ALIASES: Record<string, number> = {
  mobile: 0, movil: 0, móvil: 0,
  web: 1, backend: 1,
  data: 2, datos: 2, infra: 2, cloud: 2,
  embedded: 3, embebidos: 3,
  practices: 4, practicas: 4, prácticas: 4, architecture: 4, arquitectura: 4,
  leadership: 5, liderazgo: 5,
};

/**
 * Terminal del portafolio: otra forma de recorrerlo, para quien prefiere
 * teclear. Usa los mismos datos que las páginas, así que nunca se desfasa.
 *
 * Funciona de dos maneras: como ventana flotante (atajo `\``) o incrustada en
 * una página con `inline`, donde al hacerse visible (`play`) teclea sola un
 * comando de demostración y deja el prompt listo para seguir.
 */
@Component({
  selector: 'app-terminal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown)': 'onGlobalKey($event)',
  },
  template: `
    @if (inline() || overlays.terminalOpen()) {
      @if (!inline()) {
        <div class="backdrop" (click)="overlays.close()"></div>
      }
      <section
        class="term"
        [class.term--inline]="inline()"
        [attr.role]="inline() ? 'region' : 'dialog'"
        [attr.aria-modal]="inline() ? null : true"
        [attr.aria-label]="t('title')"
        (click)="focus()"
      >
        <header class="bar">
          <span class="dot dot--r" (click)="overlays.close()"></span><span class="dot dot--y"></span><span class="dot dot--g"></span>
          <span class="title">{{ t('title') }}</span>
        </header>
        <div class="screen" #screen>
          @for (line of lines(); track $index) {
            @if (line.route) {
              <button type="button" class="line line--link" data-cursor="open" (click)="$event.stopPropagation(); openRoute(line.route)">{{ line.text }}<span class="go">↗</span></button>
            } @else {
              <pre class="line" [attr.data-kind]="line.kind">@if (line.kind === 'input') {<span class="prompt">➜ ~ </span>}{{ line.text }}</pre>
            }
          }
          <label class="prompt-row">
            <span class="prompt">➜ ~</span>
            <input
              #input
              type="text"
              [value]="draft()"
              (input)="draft.set($any($event.target).value)"
              (keydown)="onKey($event)"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              aria-label="terminal input"
            />
          </label>
        </div>
      </section>
    }
  `,
  styles: `
    .term ::selection, .term::selection { background: rgba(255, 255, 255, 0.2); color: #fff; }
    .backdrop { position: fixed; inset: 0; z-index: 1000; background: rgba(10, 10, 10, 0.45); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
    .term {
      position: fixed; z-index: 1001; left: 50%; top: 50%; width: min(820px, calc(100vw - 32px)); height: min(560px, calc(100vh - 64px));
      transform: translate(-50%, -50%); display: flex; flex-direction: column; border-radius: 14px; overflow: hidden;
      background: #111214; color: #d6d6d6; box-shadow: 0 50px 140px -30px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.06);
      font: 400 13.5px/1.6 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      animation: rise 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .bar { display: flex; align-items: center; gap: 8px; padding: 12px 14px; background: #1b1c1f; border-bottom: 1px solid #000; }
    .dot { width: 12px; height: 12px; border-radius: 50%; }
    .dot--r { background: #ff5f57; cursor: pointer; } .dot--y { background: #febc2e; } .dot--g { background: #28c840; }
    .title { flex: 1; text-align: center; margin-right: 52px; color: #8b8b8b; font-size: 12px; }
    .screen { flex: 1; overflow-y: auto; padding: 16px 18px 24px; scrollbar-width: thin; }
    .line { margin: 0 0 4px; white-space: pre-wrap; word-break: break-word; font: inherit; }
    .line[data-kind='muted'] { color: #7c7c7c; }
    .line[data-kind='accent'] { color: #b9f18c; }
    .line[data-kind='error'] { color: #ff7a7a; }
    .line[data-kind='input'] { color: #fff; }
    .prompt { color: #b9f18c; }
    .term--inline {
      position: relative; z-index: auto; left: auto; top: auto; transform: none;
      width: 100%; height: 470px; animation: none;
      box-shadow: 0 60px 120px -60px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.04);
    }
    .line--link {
      display: flex; align-items: center; width: 100%; margin: 0 0 2px; padding: 2px 6px; margin-left: -6px;
      border: 0; border-radius: 6px; background: transparent; color: #d6d6d6; text-align: left; white-space: pre; overflow: hidden;
      font: inherit; cursor: pointer; transition: background-color 160ms ease, color 160ms ease;
    }
    .line--link:hover { background: rgba(185, 241, 140, 0.1); color: #fff; }
    .go { margin-left: auto; padding-left: 12px; color: #b9f18c; opacity: 0; transition: opacity 160ms ease; }
    .line--link:hover .go { opacity: 1; }
    .prompt-row { display: flex; align-items: center; gap: 8px; }
    .prompt-row input { flex: 1; border: 0; outline: 0; background: transparent; color: #fff; font: inherit; caret-color: #b9f18c; }
    @keyframes rise { from { opacity: 0; transform: translate(-50%, -47%) scale(0.98); } }
  `,
})
export class TerminalComponent {
  /** Incrustada en la página en lugar de flotante. */
  readonly inline = input(false);
  /** En modo incrustado, arranca la demostración al hacerse visible. */
  readonly play = input(false);
  /** Comando que teclea sola la demostración. */
  readonly demo = input('projects');

  protected readonly overlays = inject(OverlayStore);
  private readonly destroyRef = inject(DestroyRef);
  private demoStarted = false;
  private demoTimer: ReturnType<typeof setTimeout> | undefined;
  private readonly i18n = inject(LanguageStore);
  private readonly themes = inject(ThemeStore);
  private readonly commands = inject(CommandService);
  private readonly experience = inject(GetExperienceUseCase);
  private readonly technologies = inject(GetTechnologiesUseCase);
  private readonly resume = inject(DownloadResumeUseCase);
  private readonly input = viewChild<ElementRef<HTMLInputElement>>('input');
  private readonly screen = viewChild<ElementRef<HTMLElement>>('screen');

  protected readonly lines = signal<readonly Line[]>([]);
  protected readonly draft = signal('');
  private readonly history: string[] = [];
  private historyIndex = -1;

  constructor() {
    effect(() => {
      if (this.inline() || !this.overlays.terminalOpen()) return;
      untracked(() => {
        if (!this.lines().length) this.lines.set([{ kind: 'muted', text: this.t('welcome') }]);
      });
      queueMicrotask(() => this.focus());
    });

    effect(() => {
      if (!this.inline() || !this.play() || this.demoStarted) return;
      this.demoStarted = true;
      untracked(() => this.runDemo());
    });

    this.destroyRef.onDestroy(() => clearTimeout(this.demoTimer));
  }

  /** Teclea el comando de demostración letra por letra y lo ejecuta. */
  private runDemo(): void {
    const command = this.demo();
    let index = 0;
    const type = () => {
      if (this.draft() !== command.slice(0, index)) return; // el visitante tomó el teclado
      if (index < command.length) {
        index += 1;
        this.draft.set(command.slice(0, index));
        this.demoTimer = setTimeout(type, 70 + Math.random() * 60);
      } else {
        this.demoTimer = setTimeout(() => {
          this.draft.set('');
          this.execute(command);
          this.lines.update((lines) => [...lines, { kind: 'muted', text: this.t('demoHint') }]);
        }, 380);
      }
    };
    this.demoTimer = setTimeout(type, 500);
  }

  protected openRoute(route: string): void {
    this.commands.openProject(route);
  }

  protected t(key: keyof typeof T): string {
    return T[key][this.i18n.language()];
  }

  protected focus(): void {
    this.input()?.nativeElement.focus({ preventScroll: true });
  }

  protected onGlobalKey(event: KeyboardEvent): void {
    if (this.inline()) return;
    if (event.key === 'Escape' && this.overlays.terminalOpen()) this.overlays.close();
    // Acento grave: el atajo clásico para abrir una consola.
    if (event.key === '`' && !this.overlays.anyOpen() && !isTyping(event.target)) {
      event.preventDefault();
      this.overlays.open('terminal');
    }
  }

  protected onKey(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      const raw = this.draft().trim();
      this.draft.set('');
      this.historyIndex = -1;
      if (raw) this.history.unshift(raw);
      this.execute(raw);
    } else if (event.key === 'ArrowUp' && this.history.length) {
      event.preventDefault();
      this.historyIndex = Math.min(this.historyIndex + 1, this.history.length - 1);
      this.draft.set(this.history[this.historyIndex]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.historyIndex = Math.max(this.historyIndex - 1, -1);
      this.draft.set(this.historyIndex >= 0 ? this.history[this.historyIndex] : '');
    } else if (event.key === 'Tab') {
      event.preventDefault();
      const names = ['help', 'whoami', 'neofetch', 'stack', 'projects', 'open', 'experience', 'contact', 'cv', 'lang', 'theme', 'clear', 'exit'];
      const match = names.find((name) => name.startsWith(this.draft().trim()));
      if (match) this.draft.set(match + ' ');
    } else if (event.key === 'l' && event.ctrlKey) {
      event.preventDefault();
      this.lines.set([]);
    }
  }

  private execute(raw: string): void {
    const out: Line[] = [{ kind: 'input', text: raw }];
    const [name = '', ...args] = raw.split(/\s+/);
    const arg = args.join(' ').toLowerCase();
    const language = this.i18n.language();

    switch (name.toLowerCase()) {
      case '':
        break;
      case 'help':
      case 'ayuda':
        out.push({ kind: 'out', text: this.t('help') });
        break;
      case 'whoami':
        out.push({ kind: 'out', text: this.t('whoami') });
        break;
      case 'neofetch':
        out.push({ kind: 'accent', text: this.neofetch() });
        break;
      case 'stack': {
        const groups = this.technologies.execute(language);
        if (!arg) {
          groups.forEach((group) => out.push({ kind: 'accent', text: group.label }, { kind: 'out', text: '  ' + group.items.join(' · ') }));
        } else if (arg in STACK_ALIASES && groups[STACK_ALIASES[arg]]) {
          const group = groups[STACK_ALIASES[arg]];
          out.push({ kind: 'accent', text: group.label }, { kind: 'out', text: '  ' + group.items.join(' · ') });
        } else {
          out.push({ kind: 'error', text: this.t('noArea') + Object.keys(STACK_ALIASES).filter((key) => /^[a-z]+$/.test(key)).join(', ') });
        }
        break;
      }
      case 'projects':
      case 'ls':
        this.commands.projects().forEach((project, index) => {
          out.push({ kind: 'out', text: `${String(index + 1).padStart(2, '0')}  ${project.title.padEnd(30)} ${project.category}`, route: project.routeId });
        });
        out.push({ kind: 'muted', text: language === 'es' ? '→ `open <n>` para ver uno' : '→ `open <n>` to view one' });
        break;
      case 'open':
      case 'cd': {
        const projects = this.commands.projects();
        const byIndex = Number(arg);
        const project = Number.isInteger(byIndex) && byIndex > 0
          ? projects[byIndex - 1]
          : projects.find((item) => item.title.toLowerCase().includes(arg) || item.routeId.includes(arg));
        if (arg && project) {
          out.push({ kind: 'accent', text: this.t('opening') + project.title + '…' });
          setTimeout(() => this.commands.openProject(project.routeId), 450);
        } else {
          out.push({ kind: 'error', text: this.t('noProject') + `"${arg}"` });
        }
        break;
      }
      case 'experience':
      case 'experiencia':
        this.experience.execute(language).forEach((job) => {
          out.push({ kind: 'accent', text: `${job.company} — ${job.position}` }, { kind: 'muted', text: `  ${job.duration} · ${job.location}` });
        });
        break;
      case 'contact':
      case 'contacto':
      case 'email':
        out.push(
          { kind: 'out', text: `email     ${ContactInfo.email}` },
          { kind: 'out', text: `linkedin  ${ContactInfo.linkedInUrl}` },
          { kind: 'out', text: `github    ${ContactInfo.githubUrl}` },
        );
        break;
      case 'cv':
      case 'resume':
        out.push({ kind: 'accent', text: this.t('downloading') });
        void this.resume.execute();
        break;
      case 'lang':
      case 'idioma':
        this.i18n.toggle();
        out.push({ kind: 'accent', text: this.t('langDone') });
        break;
      case 'theme':
      case 'tema': {
        const wanted = arg.startsWith('d') || arg.startsWith('o') ? 'dark' : arg.startsWith('l') || arg.startsWith('c') ? 'light' : null;
        if (wanted) this.themes.set(wanted);
        else this.themes.toggle();
        out.push({ kind: 'accent', text: this.t(this.themes.isDark() ? 'themeDark' : 'themeLight') });
        break;
      }
      case 'clear':
        this.lines.set([]);
        return;
      case 'exit':
      case 'quit':
        if (this.inline()) this.lines.set([]);
        else this.overlays.close();
        return;
      case 'sudo':
        out.push({ kind: 'accent', text: this.t('sudo') });
        break;
      default:
        out.push({ kind: 'error', text: this.t('notFound') + name }, { kind: 'muted', text: this.t('tryHelp') });
    }

    this.lines.update((lines) => [...lines, ...out]);
    queueMicrotask(() => {
      const screen = this.screen()?.nativeElement;
      if (screen) screen.scrollTop = screen.scrollHeight;
    });
  }

  private neofetch(): string {
    const es = this.i18n.language() === 'es';
    const projects = this.commands.projects().length;
    const years = new Date().getFullYear() - 2022;
    const rows = [
      ['user', 'daniel@querétaro'],
      [es ? 'rol' : 'role', es ? 'Ingeniero de software · full stack' : 'Software engineer · full stack'],
      [es ? 'formación' : 'degree', es ? 'Ing. en Sistemas Embebidos · Mondragon' : 'Embedded Systems Eng. · Mondragon'],
      [es ? 'experiencia' : 'experience', `${years}+ ${es ? 'años' : 'years'} · Bosch · Siemens · LeanCe · IENTC`],
      ['front', 'Flutter · Angular · React'],
      ['back', 'Node.js · TypeScript · AWS Lambda · Prisma'],
      ['data', 'MySQL · MongoDB · S3'],
      [es ? 'proyectos' : 'projects', es ? `10+ propios · ${projects} en este portafolio` : `10+ own · ${projects} in this portfolio`],
      [es ? 'sistemas' : 'systems', es ? '20+ en mantenimiento' : '20+ under maintenance'],
      [es ? 'idiomas' : 'languages', es ? 'Español · Inglés' : 'Spanish · English'],
    ];
    const art = ['   ██████╗ ██╗     ', '   ██╔══██╗██║     ', '   ██║  ██║██║     ', '   ██║  ██║██║     ', '   ██████╔╝███████╗', '   ╚═════╝ ╚══════╝', '', '', ''];
    return rows.map(([key, value], index) => `${(art[index] ?? '').padEnd(19)}   ${key.padEnd(12)} ${value}`).join('\n');
  }
}

function isTyping(target: EventTarget | null): boolean {
  const element = target as HTMLElement | null;
  return !!element && (element.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName));
}
