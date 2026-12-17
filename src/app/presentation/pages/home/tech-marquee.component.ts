import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  inject,
  viewChildren,
} from '@angular/core';
import { prefersReducedMotion } from '../../../core/utils/motion';

const ROWS: readonly (readonly string[])[] = [
  ['Angular', 'Flutter', 'TypeScript', 'React', 'Three.js', 'Node.js', 'Express', 'Prisma', 'Tailwind CSS', 'Signals'],
  ['AWS Lambda', 'S3', 'MongoDB', 'MySQL', 'Stripe Connect', 'OpenAI', 'BLoC', 'Clean Architecture', 'Docker', 'Embedded C'],
];

/**
 * Dos franjas de tecnologías que se desplazan en sentidos opuestos.
 *
 * La velocidad del scroll se suma a la del desplazamiento y las inclina un
 * poco, así la sección responde a cómo se recorre la página. Al pasar el
 * cursor sobre una franja, frena. Con movimiento reducido queda quieta.
 */
@Component({
  selector: 'app-tech-marquee',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="marquee" aria-label="Stack">
      @for (row of rows; track $index; let r = $index) {
        <div class="row" #row [class.row--alt]="r % 2 === 1">
          <div class="track">
            @for (copy of [0, 1]; track copy) {
              @for (item of row; track item) {
                <span class="item" [attr.aria-hidden]="copy === 1 ? true : null">{{ item }}</span>
                <span class="sep" aria-hidden="true">✳</span>
              }
            }
          </div>
        </div>
      }
    </section>
  `,
  styles: `
    :host { display: block; overflow: hidden; }
    .marquee { display: flex; flex-direction: column; gap: 6px; padding: 24px 0; }
    .row { overflow: hidden; white-space: nowrap; }
    .track { display: inline-flex; align-items: center; gap: 28px; will-change: transform; }
    .row > .track { transform-origin: center; }
    .marquee { contain: layout paint; }
    .item {
      font: 700 clamp(34px, 6vw, 84px)/1.15 'VisueltPro', sans-serif;
      letter-spacing: -0.03em;
      color: var(--c-letter);
      transition: color 250ms ease, -webkit-text-stroke-color 250ms ease;
    }
    .row--alt .item {
      color: transparent;
      -webkit-text-stroke: 1.2px rgb(var(--ink) / 0.55);
    }
    .item:hover { color: #9a9a9a; }
    .row--alt .item:hover { color: var(--c-letter); -webkit-text-stroke-color: var(--c-letter); }
    .sep { font-size: clamp(18px, 2.4vw, 32px); color: rgb(var(--ink) / 0.35); }
  `,
})
export class TechMarqueeComponent {
  protected readonly rows = ROWS;

  private readonly rowEls = viewChildren<ElementRef<HTMLElement>>('row');
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (prefersReducedMotion()) return;
      this.zone.runOutsideAngular(() => this.start());
    });
  }

  private start(): void {
    // Velocidad base del desplazamiento, en px por milisegundo.
    const BASE_SPEED = 0.05;

    // El desplazamiento continuo es una animación del navegador (Web Animations
    // API): corre en el compositor, sin ejecutar JavaScript en cada frame. El
    // código solo interviene mientras hay scroll o hover, para cambiar la
    // velocidad (`playbackRate`) y la inclinación.
    const rows = this.rowEls().map((ref, index) => {
      const el = ref.nativeElement;
      const track = el.firstElementChild as HTMLElement;
      const animation = track.animate(
        [{ transform: 'translate3d(0, 0, 0)' }, { transform: 'translate3d(-50%, 0, 0)' }],
        { duration: 60_000, iterations: Infinity, direction: index % 2 === 0 ? 'normal' : 'reverse' },
      );
      animation.pause();
      return { el, track, animation, slow: 1, hovered: false, direction: index % 2 === 0 ? 1 : -1 };
    });

    // La duración depende del ancho de media pista; se recalcula al cambiar de tamaño.
    const measure = () =>
      rows.forEach((row) => row.animation.effect?.updateTiming({ duration: Math.max(row.track.scrollWidth / 2 / BASE_SPEED, 1) }));
    const resize = new ResizeObserver(measure);
    rows.forEach((row) => resize.observe(row.track));
    measure();

    let lastScroll = window.scrollY;
    let velocity = 0;
    let frame = 0;
    let visible = false;

    // Ciclo corto: solo corre mientras la velocidad o el freno por hover se
    // están asentando; en reposo no hay JavaScript ejecutándose.
    const tick = () => {
      const scroll = window.scrollY;
      velocity += (scroll - lastScroll - velocity) * 0.12;
      lastScroll = scroll;
      let settling = Math.abs(velocity) > 0.05;

      for (const row of rows) {
        const goal = row.hovered ? 0.15 : 1;
        row.slow += (goal - row.slow) * 0.08;
        if (Math.abs(goal - row.slow) > 0.005) settling = true;
        row.animation.playbackRate = (1 + Math.min(Math.abs(velocity), 60) * 0.4) * row.slow;
        const skew = Math.max(Math.min(velocity * 0.15, 8), -8);
        row.el.style.transform = Math.abs(skew) > 0.02 ? `skewX(${skew * row.direction}deg)` : '';
      }
      frame = visible && settling ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (visible && !frame) frame = requestAnimationFrame(tick);
    };

    const listeners: [EventTarget, string, EventListener][] = [];
    const on = (target: EventTarget, type: string, handler: EventListener) => {
      target.addEventListener(type, handler, { passive: true });
      listeners.push([target, type, handler]);
    };
    rows.forEach((row) => {
      on(row.el, 'pointerenter', () => {
        row.hovered = true;
        wake();
      });
      on(row.el, 'pointerleave', () => {
        row.hovered = false;
        wake();
      });
    });
    on(window, 'scroll', wake);

    // Fuera de pantalla la animación se pausa del todo.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      rows.forEach((row) => (visible ? row.animation.play() : row.animation.pause()));
      lastScroll = window.scrollY;
      wake();
    });
    observer.observe(this.host.nativeElement);

    this.destroyRef.onDestroy(() => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      listeners.forEach(([target, type, handler]) => target.removeEventListener(type, handler));
      rows.forEach((row) => row.animation.cancel());
    });
  }
}
