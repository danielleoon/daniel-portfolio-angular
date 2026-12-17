import { DestroyRef, Directive, ElementRef, NgZone, afterNextRender, inject, input } from '@angular/core';
import { hasFinePointer, prefersReducedMotion } from '../../../core/utils/motion';

function enabled(): boolean {
  return hasFinePointer() && !prefersReducedMotion();
}

/** Posición del puntero dentro del elemento, de 0 a 1 en cada eje. */
interface PointerFrame {
  readonly x: number;
  readonly y: number;
  readonly rect: DOMRect;
}

/**
 * Base común de los efectos de puntero.
 *
 * Los eventos de puntero llegan a más de 120 por segundo; aquí solo se guarda
 * la última coordenada y el trabajo real (leer la geometría y escribir estilos)
 * se hace una vez por frame en `requestAnimationFrame`. Todo corre fuera de la
 * zona de Angular, así que mover el mouse nunca dispara detección de cambios.
 */
function trackPointer(
  element: HTMLElement,
  zone: NgZone,
  destroyRef: DestroyRef,
  handlers: { enter?: () => void; frame: (state: PointerFrame) => void; leave: () => void },
): void {
  let frame = 0;
  let clientX = 0;
  let clientY = 0;
  let inside = false;

  const flush = () => {
    frame = 0;
    if (!inside) return;
    const rect = element.getBoundingClientRect();
    handlers.frame({ x: (clientX - rect.left) / rect.width, y: (clientY - rect.top) / rect.height, rect });
  };
  const onEnter = () => {
    inside = true;
    handlers.enter?.();
  };
  const onMove = (event: PointerEvent) => {
    clientX = event.clientX;
    clientY = event.clientY;
    inside = true;
    if (!frame) frame = requestAnimationFrame(flush);
  };
  const onLeave = () => {
    inside = false;
    cancelAnimationFrame(frame);
    frame = 0;
    handlers.leave();
  };

  zone.runOutsideAngular(() => {
    element.addEventListener('pointerenter', onEnter, { passive: true });
    element.addEventListener('pointermove', onMove, { passive: true });
    element.addEventListener('pointerleave', onLeave, { passive: true });
  });
  destroyRef.onDestroy(() => {
    cancelAnimationFrame(frame);
    element.removeEventListener('pointerenter', onEnter);
    element.removeEventListener('pointermove', onMove);
    element.removeEventListener('pointerleave', onLeave);
  });
}

/**
 * El elemento se acerca un poco al puntero cuando este pasa cerca, como si lo
 * atrajera. Pensado para botones de llamada a la acción.
 */
@Directive({ selector: '[appMagnetic]' })
export class MagneticDirective {
  /** Fracción del desplazamiento del puntero que sigue el elemento. */
  readonly strength = input(0.3, { alias: 'appMagnetic', transform: (value: unknown) => Number(value) || 0.3 });

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (!enabled()) return;
      const element = this.host.nativeElement as HTMLElement;
      element.style.transition = 'transform 350ms cubic-bezier(0.2, 0.8, 0.2, 1)';
      trackPointer(element, this.zone, this.destroyRef, {
        enter: () => (element.style.willChange = 'transform'),
        frame: ({ x, y, rect }) => {
          const strength = this.strength();
          element.style.transform = `translate3d(${(x - 0.5) * rect.width * strength}px, ${(y - 0.5) * rect.height * strength}px, 0)`;
        },
        leave: () => {
          element.style.transform = '';
          element.style.willChange = '';
        },
      });
    });
  }
}

/**
 * Inclinación en 3D siguiendo al puntero, con un brillo que se mueve encima.
 * Da profundidad a capturas y tarjetas sin cambiar su maquetación.
 */
@Directive({ selector: '[appTilt]' })
export class TiltDirective {
  /** Grados máximos de inclinación. */
  readonly maxTilt = input(6, { alias: 'appTilt', transform: (value: unknown) => Number(value) || 6 });

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (!enabled()) return;
      const element = this.host.nativeElement as HTMLElement;
      const glare = document.createElement('span');
      Object.assign(glare.style, {
        position: 'absolute', inset: '0', pointerEvents: 'none', borderRadius: 'inherit',
        background: 'radial-gradient(600px circle at var(--gx, 50%) var(--gy, 50%), rgba(255,255,255,0.22), transparent 40%)',
        opacity: '0', transition: 'opacity 300ms ease', zIndex: '2',
      } satisfies Partial<CSSStyleDeclaration>);
      if (getComputedStyle(element).position === 'static') element.style.position = 'relative';
      element.appendChild(glare);
      element.style.transition = 'transform 400ms cubic-bezier(0.2, 0.8, 0.2, 1)';

      trackPointer(element, this.zone, this.destroyRef, {
        enter: () => (element.style.willChange = 'transform'),
        frame: ({ x, y }) => {
          const max = this.maxTilt();
          element.style.transform = `perspective(1200px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg) scale(1.01)`;
          glare.style.setProperty('--gx', `${x * 100}%`);
          glare.style.setProperty('--gy', `${y * 100}%`);
          glare.style.opacity = '1';
        },
        leave: () => {
          element.style.transform = '';
          element.style.willChange = '';
          glare.style.opacity = '0';
        },
      });
      this.destroyRef.onDestroy(() => glare.remove());
    });
  }
}

/**
 * Foco de luz: publica la posición del puntero dentro del elemento como
 * `--spot-x` y `--spot-y`, y activa `--spot-o` mientras está encima. El estilo
 * global `.spotlight` dibuja con eso un brillo suave que sigue al cursor.
 */
@Directive({ selector: '[appSpotlight]', host: { class: 'spotlight' } })
export class SpotlightDirective {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (!enabled()) return;
      const element = this.host.nativeElement as HTMLElement;
      trackPointer(element, this.zone, this.destroyRef, {
        frame: ({ x, y, rect }) => {
          element.style.setProperty('--spot-x', `${x * rect.width}px`);
          element.style.setProperty('--spot-y', `${y * rect.height}px`);
          element.style.setProperty('--spot-o', '1');
        },
        leave: () => element.style.setProperty('--spot-o', '0'),
      });
    });
  }
}

/**
 * Paralaje con el puntero: publica `--px` y `--py` (de -1 a 1) según dónde está
 * el cursor dentro del elemento, para que los hijos se desplacen en capas.
 */
@Directive({ selector: '[appParallax]' })
export class ParallaxDirective {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (!enabled()) return;
      const element = this.host.nativeElement as HTMLElement;
      trackPointer(element, this.zone, this.destroyRef, {
        frame: ({ x, y }) => {
          element.style.setProperty('--px', (x * 2 - 1).toFixed(3));
          element.style.setProperty('--py', (y * 2 - 1).toFixed(3));
        },
        leave: () => {
          element.style.setProperty('--px', '0');
          element.style.setProperty('--py', '0');
        },
      });
    });
  }
}
