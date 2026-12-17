import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { hasFinePointer, lerp, prefersReducedMotion } from '../../../core/utils/motion';

const INTERACTIVE = 'a, button, [role="button"], [role="tab"], select, label, summary, [data-cursor]';
const TEXT_FIELD = 'input, textarea, [contenteditable="true"]';

type Mode = 'off' | 'fine' | 'touch';

/**
 * Cursor propio y respuesta al toque.
 *
 * Con mouse: un punto exacto y un anillo que lo sigue con inercia y se estira en
 * la dirección del movimiento, en el mismo gris que la malla de puntos del
 * fondo: un gris medio que se lee sobre secciones claras y oscuras.
 * Sobre algo clicable el anillo crece como una lente tenue; si el elemento
 * trae `data-cursor` aparece una burbuja con esa etiqueta. En campos de texto
 * se retira para dejar el cursor de texto del sistema.
 *
 * Con clic o con el dedo: dos ondas concéntricas en gris salen
 * del punto, para que cada toque tenga respuesta en cualquier pantalla.
 *
 * Todo corre fuera de la zona de Angular con `requestAnimationFrame`.
 */
@Component({
  selector: 'app-cursor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ripples" #ripples></div>
    @if (mode() === 'fine') {
      <div class="bubble" #bubble [class.is-on]="!!label()">{{ label() }}</div>
      <div class="ring" #ring [class.is-active]="active()" [class.is-hidden]="hidden()"></div>
      <div class="dot" #dot [class.is-active]="active()" [class.is-hidden]="hidden() || !!label()"></div>
    }
  `,
  styles: `
    :host { position: fixed; inset: 0; pointer-events: none; z-index: 9999; }
    .dot, .ring, .bubble { position: fixed; top: 0; left: 0; will-change: transform; }

    .dot {
      width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%;
      background: #707070;
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.25);
      transition: opacity 180ms ease;
    }
    .dot.is-active { opacity: 0; }

    .ring {
      width: 40px; height: 40px; margin: -20px 0 0 -20px; border-radius: 50%;
      border: 1.5px solid rgba(112, 112, 112, 0.55);
      transition:
        width 380ms cubic-bezier(0.22, 1, 0.36, 1), height 380ms cubic-bezier(0.22, 1, 0.36, 1),
        margin 380ms cubic-bezier(0.22, 1, 0.36, 1), background-color 300ms ease,
        border-color 300ms ease, opacity 200ms ease;
    }
    .ring.is-active { width: 72px; height: 72px; margin: -36px 0 0 -36px; background: rgba(112, 112, 112, 0.12); border-color: rgba(112, 112, 112, 0.35); }
    .is-hidden { opacity: 0 !important; }

    .bubble {
      margin: 0; padding: 10px 16px; border-radius: 100px;
      background: var(--c-letter); color: var(--c-white);
      font: 600 11px/1 'VisueltPro', sans-serif; letter-spacing: 1.6px; text-transform: uppercase;
      white-space: nowrap; box-shadow: 0 10px 30px -10px rgb(var(--ink) / 0.45);
      opacity: 0; scale: 0.6;
      transition: opacity 220ms ease, scale 380ms cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .bubble.is-on { opacity: 1; scale: 1; }

    .ripples { position: fixed; inset: 0; overflow: hidden; }
    :host ::ng-deep .ripple {
      position: fixed; top: 0; left: 0; width: 16px; height: 16px; margin: -8px 0 0 -8px;
      border-radius: 50%; border: 1.5px solid rgba(112, 112, 112, 0.5);
      animation: ripple 700ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    :host ::ng-deep .ripple.is-late { border-color: rgba(112, 112, 112, 0.28); animation-delay: 90ms; animation-duration: 900ms; opacity: 0; }
    :host ::ng-deep .ripple.is-core {
      border: 0; background: rgba(112, 112, 112, 0.16);
      animation: core 420ms ease-out forwards;
    }
    @keyframes ripple {
      0% { opacity: 1; scale: 0.4; }
      100% { opacity: 0; scale: 5.5; }
    }
    @keyframes core {
      0% { opacity: 1; scale: 0.6; }
      100% { opacity: 0; scale: 2.6; }
    }
  `,
})
export class CursorComponent {
  protected readonly mode = signal<Mode>('off');
  protected readonly active = signal(false);
  protected readonly hidden = signal(true);
  protected readonly label = signal('');

  private readonly dot = viewChild<ElementRef<HTMLElement>>('dot');
  private readonly ring = viewChild<ElementRef<HTMLElement>>('ring');
  private readonly bubble = viewChild<ElementRef<HTMLElement>>('bubble');
  private readonly ripples = viewChild.required<ElementRef<HTMLElement>>('ripples');
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (prefersReducedMotion()) return;
      const mode: Mode = hasFinePointer() ? 'fine' : 'touch';
      this.mode.set(mode);
      if (mode === 'fine') document.documentElement.classList.add('has-custom-cursor');
      // Esperar a que el @if pinte el punto y el anillo.
      requestAnimationFrame(() => this.start(mode));
    });
  }

  private set<T>(target: { (): T; set(value: T): void }, value: T): void {
    if (target() !== value) this.zone.run(() => target.set(value));
  }

  /** Dos ondas y un destello en el punto del clic o del toque. */
  private ripple(x: number, y: number): void {
    const layer = this.ripples().nativeElement;
    for (const extra of ['is-core', '', 'is-late']) {
      const wave = document.createElement('span');
      wave.className = `ripple ${extra}`.trim();
      wave.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      wave.addEventListener('animationend', () => wave.remove(), { once: true });
      layer.appendChild(wave);
    }
  }

  private start(mode: Mode): void {
    const listeners: [EventTarget, string, EventListener][] = [];
    const on = (target: EventTarget, type: string, handler: EventListener) => {
      target.addEventListener(type, handler, { passive: true });
      listeners.push([target, type, handler]);
    };

    if (mode === 'touch') {
      this.zone.runOutsideAngular(() =>
        on(window, 'pointerdown', (event) => this.ripple((event as PointerEvent).clientX, (event as PointerEvent).clientY)),
      );
      this.destroyRef.onDestroy(() => listeners.forEach(([t, type, h]) => t.removeEventListener(type, h)));
      return;
    }

    const target = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let scale = 1;
    let pressed = false;
    let frame = 0;

    const tick = () => {
      const previousX = ring.x;
      const previousY = ring.y;
      ring.x = lerp(ring.x, target.x, 0.2);
      ring.y = lerp(ring.y, target.y, 0.2);

      // Estiramiento según la velocidad: el anillo se alarga hacia donde va.
      const vx = ring.x - previousX;
      const vy = ring.y - previousY;
      const speed = Math.min(Math.hypot(vx, vy), 40);
      const stretch = this.active() ? 0 : speed / 90;
      const angle = Math.atan2(vy, vx);
      scale = lerp(scale, pressed ? 0.72 : 1, 0.25);

      const dot = this.dot()?.nativeElement;
      const ringEl = this.ring()?.nativeElement;
      const bubble = this.bubble()?.nativeElement;
      if (dot) dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) scale(${pressed ? 1.8 : 1})`;
      if (ringEl) {
        ringEl.style.transform =
          `translate3d(${ring.x}px, ${ring.y}px, 0) rotate(${angle}rad) ` +
          `scale(${scale * (1 + stretch)}, ${scale * (1 - stretch * 0.6)})`;
      }
      if (bubble) bubble.style.transform = `translate3d(${ring.x + 18}px, ${ring.y + 18}px, 0)`;

      // Con el mouse quieto y el anillo ya encima del punto, el ciclo duerme
      // hasta el siguiente movimiento o clic.
      const settled =
        Math.abs(target.x - ring.x) < 0.1 && Math.abs(target.y - ring.y) < 0.1 && Math.abs(scale - (pressed ? 0.72 : 1)) < 0.005;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    this.zone.runOutsideAngular(() => {
      on(window, 'pointermove', (event) => {
        const e = event as PointerEvent;
        if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
        target.x = e.clientX;
        target.y = e.clientY;
        if (ring.x < 0) { ring.x = target.x; ring.y = target.y; }
        wake();
        if (this.hidden() && !(e.target as Element | null)?.closest?.(TEXT_FIELD)) this.set(this.hidden, false);
      });
      on(document, 'pointerover', (event) => {
        const element = event.target as Element | null;
        const textField = !!element?.closest?.(TEXT_FIELD);
        const interactive = textField ? null : (element?.closest?.(INTERACTIVE) as HTMLElement | null);
        this.set(this.hidden, textField);
        this.set(this.active, !!interactive);
        this.set(this.label, interactive?.dataset['cursor'] ?? '');
      });
      on(document.documentElement, 'pointerleave', () => this.set(this.hidden, true));
      on(window, 'blur', () => this.set(this.hidden, true));
      on(window, 'pointerdown', (event) => {
        pressed = true;
        wake();
        this.ripple((event as PointerEvent).clientX, (event as PointerEvent).clientY);
      });
      on(window, 'pointerup', () => {
        pressed = false;
        wake();
      });
      wake();
    });

    this.destroyRef.onDestroy(() => {
      cancelAnimationFrame(frame);
      listeners.forEach(([t, type, h]) => t.removeEventListener(type, h));
      document.documentElement.classList.remove('has-custom-cursor');
    });
  }
}
