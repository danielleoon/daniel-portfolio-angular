import { Injectable, computed, signal } from '@angular/core';

export type OverlayKind = 'palette' | 'terminal';

/**
 * Qué capa flotante está abierta. Solo una a la vez: abrir la terminal desde la
 * paleta de comandos cierra la paleta.
 */
@Injectable({ providedIn: 'root' })
export class OverlayStore {
  private readonly state = signal<OverlayKind | null>(null);

  readonly current = this.state.asReadonly();
  readonly paletteOpen = computed(() => this.state() === 'palette');
  readonly terminalOpen = computed(() => this.state() === 'terminal');
  readonly anyOpen = computed(() => this.state() !== null);

  open(kind: OverlayKind): void {
    this.state.set(kind);
  }

  toggle(kind: OverlayKind): void {
    this.state.update((current) => (current === kind ? null : kind));
  }

  close(): void {
    this.state.set(null);
  }
}
