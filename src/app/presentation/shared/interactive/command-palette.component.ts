import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { LocalizedText } from '../../../domain/entities';
import { LanguageStore } from '../../state/language.store';
import { OverlayStore } from '../../state/overlay.store';
import { Command, CommandGroup, CommandService } from './command.service';

const T = {
  placeholder: { en: 'Search pages, projects, stack or actions…', es: 'Busca páginas, proyectos, tecnologías o acciones…' },
  empty: { en: 'Nothing matches. Try “flutter”, “angular” or “cv”.', es: 'Nada coincide. Prueba con “flutter”, “angular” o “cv”.' },
  pages: { en: 'Pages', es: 'Páginas' },
  projects: { en: 'Projects', es: 'Proyectos' },
  actions: { en: 'Actions', es: 'Acciones' },
  copied: { en: 'Copied', es: 'Copiado' },
  navigate: { en: 'navigate', es: 'navegar' },
  open: { en: 'open', es: 'abrir' },
  close: { en: 'close', es: 'cerrar' },
  hintButton: { en: 'Quick search', es: 'Búsqueda rápida' },
} satisfies Record<string, LocalizedText>;

const GROUP_ORDER: readonly CommandGroup[] = ['pages', 'projects', 'actions'];

/**
 * Paleta de comandos (⌘K / Ctrl+K / "/"): el atajo de cualquier herramienta de
 * desarrollo, aplicado a navegar el portafolio.
 */
@Component({
  selector: 'app-command-palette',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown)': 'onGlobalKey($event)',
  },
  template: `
    <button type="button" class="launcher" data-cursor="⌘K" (click)="overlays.toggle('palette')" [attr.aria-label]="t('hintButton')">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></svg>
      <span class="launcher__text">{{ t('hintButton') }}</span>
      <kbd>{{ isMac ? '⌘' : 'Ctrl' }} K</kbd>
    </button>

    @if (overlays.paletteOpen()) {
      <div class="backdrop" (click)="overlays.close()"></div>
      <div class="panel" role="dialog" aria-modal="true" [attr.aria-label]="t('hintButton')">
        <div class="search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></svg>
          <input
            #input
            type="text"
            [placeholder]="t('placeholder')"
            [value]="query()"
            (input)="onInput($event)"
            (keydown)="onKey($event)"
            autocomplete="off"
            spellcheck="false"
            aria-controls="palette-list"
          />
          <kbd>esc</kbd>
        </div>

        <div class="list" id="palette-list" role="listbox">
          @for (group of groups(); track group.key) {
            <p class="group">{{ t(group.key) }}</p>
            @for (item of group.items; track item.command.id) {
              <button
                type="button"
                class="item"
                role="option"
                [attr.aria-selected]="item.index === selected()"
                [class.is-selected]="item.index === selected()"
                (mouseenter)="selected.set(item.index)"
                (click)="run(item.command)"
              >
                <span class="item__icon" [attr.data-group]="item.command.group" aria-hidden="true"></span>
                <span class="item__title">{{ item.command.title }}</span>
                <span class="item__hint">{{ copiedId() === item.command.id ? t('copied') + ' ✓' : item.command.hint }}</span>
              </button>
            }
          } @empty {
            <p class="empty">{{ t('empty') }}</p>
          }
        </div>

        <div class="footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> {{ t('navigate') }}</span>
          <span><kbd>↵</kbd> {{ t('open') }}</span>
          <span><kbd>esc</kbd> {{ t('close') }}</span>
        </div>
      </div>
    }
  `,
  styles: `
    :host { font-family: 'VisueltPro', -apple-system, sans-serif; }
    kbd {
      display: inline-grid; place-items: center; min-width: 22px; height: 22px; padding: 0 6px;
      border-radius: 6px; border: 1px solid var(--c-grey); background: var(--c-white); color: var(--c-grey-600);
      font: 500 11px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
    }
    svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; }

    .launcher {
      position: fixed; right: 28px; bottom: 28px; z-index: 900;
      display: inline-flex; align-items: center; gap: 10px; padding: 10px 12px 10px 16px;
      border-radius: 100px; background: rgb(var(--paper) / 0.96); color: var(--c-letter);
      box-shadow: 0 10px 30px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgb(var(--ink) / 0.08);
      font-size: 13px; transition: transform 200ms ease, box-shadow 200ms ease;
    }
    .launcher:hover { transform: translateY(-2px); box-shadow: 0 16px 40px -14px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(0, 0, 0, 0.08); }
    @media (max-width: 768px) { .launcher__text, .launcher kbd { display: none; } .launcher { padding: 12px; right: 18px; bottom: 18px; } }

    .backdrop { position: fixed; inset: 0; z-index: 1000; background: rgba(20, 20, 20, 0.35); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); animation: fade 160ms ease; }
    .panel {
      position: fixed; z-index: 1001; left: 50%; top: 14vh; width: min(640px, calc(100vw - 32px));
      transform: translateX(-50%); border-radius: 18px; overflow: hidden;
      background: rgb(var(--paper) / 0.96); box-shadow: 0 40px 120px -30px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(0, 0, 0, 0.06);
      animation: rise 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .search { display: flex; align-items: center; gap: 12px; padding: 18px 20px; border-bottom: 1px solid #eee; color: #757575; }
    .search input { flex: 1; border: 0; outline: 0; background: transparent; font: 400 17px/1.4 'VisueltPro', sans-serif; color: var(--c-letter); }
    .list { max-height: min(52vh, 440px); overflow-y: auto; padding: 8px; scrollbar-width: thin; }
    .group { margin: 12px 12px 6px; font-size: 11px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: #a0a0a0; }
    .item {
      width: 100%; display: grid; grid-template-columns: 28px 1fr auto; align-items: center; gap: 12px;
      padding: 11px 12px; border-radius: 10px; text-align: left; color: var(--c-letter);
    }
    .item.is-selected { background: #f1f1f1; }
    .item__title { font-size: 15px; }
    .item__hint { font-size: 12px; color: var(--c-grey-500); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 260px; }
    .item__icon { width: 28px; height: 28px; border-radius: 8px; background: #ececec; position: relative; }
    .item__icon::after { content: ''; position: absolute; inset: 9px; border-radius: 3px; border: 1.6px solid #6f6f6f; }
    .item__icon[data-group='projects']::after { border-radius: 50%; }
    .item__icon[data-group='actions'] { background: rgb(var(--ink) / 0.08); }
    .item__icon[data-group='actions']::after { border-color: var(--c-letter); transform: rotate(45deg); }
    .empty { padding: 28px 16px; text-align: center; color: #9a9a9a; font-size: 14px; }
    .footer { display: flex; gap: 18px; padding: 12px 20px; border-top: 1px solid #eee; font-size: 12px; color: #9a9a9a; }
    .footer span { display: inline-flex; align-items: center; gap: 6px; }
    @keyframes fade { from { opacity: 0; } }
    @keyframes rise { from { opacity: 0; transform: translate(-50%, 12px) scale(0.98); } }
  `,
})
export class CommandPaletteComponent {
  protected readonly overlays = inject(OverlayStore);
  private readonly i18n = inject(LanguageStore);
  private readonly commands = inject(CommandService);
  private readonly input = viewChild<ElementRef<HTMLInputElement>>('input');

  protected readonly isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
  protected readonly query = signal('');
  protected readonly selected = signal(0);
  protected readonly copiedId = signal<string | null>(null);

  protected readonly results = computed(() => this.commands.search(this.query()));

  /** Agrupa los resultados conservando un índice plano para el teclado. */
  protected readonly groups = computed(() => {
    let index = 0;
    const byGroup = GROUP_ORDER.map((key) => ({
      key,
      items: this.results()
        .filter((command) => command.group === key)
        .map((command) => ({ command, index: 0 })),
    })).filter((group) => group.items.length);
    for (const group of byGroup) for (const item of group.items) item.index = index++;
    return byGroup;
  });

  private readonly flat = computed(() => this.groups().flatMap((group) => group.items.map((item) => item.command)));

  constructor() {
    effect(() => {
      if (!this.overlays.paletteOpen()) return;
      this.query.set('');
      this.selected.set(0);
      queueMicrotask(() => this.input()?.nativeElement.focus());
    });
  }

  protected t(key: keyof typeof T): string {
    return T[key][this.i18n.language()];
  }

  protected onGlobalKey(event: KeyboardEvent): void {
    const typing = isTyping(event.target);
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.overlays.toggle('palette');
    } else if (event.key === '/' && !typing && !this.overlays.anyOpen()) {
      event.preventDefault();
      this.overlays.open('palette');
    } else if (event.key === 'Escape' && this.overlays.paletteOpen()) {
      this.overlays.close();
    }
  }

  protected onInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.selected.set(0);
  }

  protected onKey(event: KeyboardEvent): void {
    const count = this.flat().length;
    if (!count) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.selected.update((value) => (value + 1) % count);
      this.scrollSelectedIntoView();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.selected.update((value) => (value - 1 + count) % count);
      this.scrollSelectedIntoView();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const command = this.flat()[this.selected()];
      if (command) void this.run(command);
    }
  }

  protected async run(command: Command): Promise<void> {
    if (command.id === 'action:email') {
      const ok = await this.commands.copyEmail();
      if (ok) {
        this.copiedId.set(command.id);
        setTimeout(() => this.copiedId.set(null), 1600);
      }
      return;
    }
    const keepsOpen = command.id === 'action:lang';
    await command.run();
    if (!keepsOpen && this.overlays.paletteOpen()) this.overlays.close();
  }

  private scrollSelectedIntoView(): void {
    queueMicrotask(() => document.querySelector('.item.is-selected')?.scrollIntoView({ block: 'nearest' }));
  }
}

function isTyping(target: EventTarget | null): boolean {
  const element = target as HTMLElement | null;
  return !!element && (element.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName));
}
