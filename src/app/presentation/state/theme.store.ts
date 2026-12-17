import { Injectable, computed, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

/**
 * Tema claro u oscuro.
 *
 * Si el visitante ya eligió uno se respeta; si no, se sigue al sistema. El
 * script en línea de `index.html` aplica la clase antes del primer pintado para
 * que no haya destello; este store solo la mantiene sincronizada.
 */
@Injectable({ providedIn: 'root' })
export class ThemeStore {
  private readonly current = signal<Theme>(readInitial());

  readonly theme = this.current.asReadonly();
  readonly isDark = computed(() => this.current() === 'dark');

  constructor() {
    apply(this.current(), false);
  }

  set(theme: Theme): void {
    if (theme === this.current()) return;
    this.current.set(theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Sin almacenamiento (modo privado): el tema dura lo que la visita.
    }
    apply(theme, true);
  }

  toggle(): void {
    this.set(this.isDark() ? 'light' : 'dark');
  }
}

function readInitial(): Theme {
  if (typeof document === 'undefined') return 'light';
  if (document.documentElement.classList.contains('theme-dark')) return 'dark';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignorar: se cae al sistema.
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

let switchTimer: ReturnType<typeof setTimeout> | undefined;

function apply(theme: Theme, animate: boolean): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (animate) {
    root.classList.add('theme-switching');
    clearTimeout(switchTimer);
    switchTimer = setTimeout(() => root.classList.remove('theme-switching'), 500);
  }
  root.classList.toggle('theme-dark', theme === 'dark');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0f1012' : '#f9f9f9');
}
