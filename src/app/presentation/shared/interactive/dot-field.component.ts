import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  inject,
  input,
} from '@angular/core';
import { hasFinePointer, prefersReducedMotion } from '../../../core/utils/motion';

interface Wave {
  readonly x: number;
  readonly y: number;
  readonly start: number;
}

/** Velocidad del frente de onda (px/ms), ancho de la banda y vida de cada onda. */
const WAVE_SPEED = 0.55;
const WAVE_BAND = 70;
const WAVE_LIFE = 1400;

/** Niveles de opacidad: los trazos se agrupan por nivel para dibujar en lotes. */
const BUCKETS = 8;
const BASE_ALPHA = 0.13;
const BASE_RADIUS = 1.1;

/**
 * Malla de puntos que reacciona al puntero: los nodos cercanos se apartan, se
 * oscurecen y se unen con líneas, como una red que se reorganiza.
 *
 * Un clic o un toque lanza una onda que recorre la malla: los puntos del frente
 * se empujan hacia afuera y se oscurecen.
 *
 * Rendimiento: la malla en reposo se pinta una sola vez en un canvas aparte y
 * cada frame solo la copia; únicamente los puntos desplazados se borran de su
 * sitio y se vuelven a dibujar, agrupados por opacidad en pocas llamadas. Las
 * posiciones viven en arreglos tipados y el ciclo se detiene en cuanto la malla
 * vuelve al reposo o sale de pantalla.
 *
 * Con movimiento reducido se queda en una malla estática. En pantallas táctiles
 * el dedo hace de puntero mientras toca.
 */
@Component({
  selector: 'app-dot-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<canvas aria-hidden="true"></canvas>',
  styles: `
    :host { position: absolute; inset: 0; display: block; pointer-events: none; contain: strict; }
    canvas { width: 100%; height: 100%; display: block; }
  `,
})
export class DotFieldComponent {
  /** Separación de la malla en px. */
  readonly gap = input(34);
  /** Radio de influencia del puntero en px. */
  readonly radius = input(170);

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.zone.runOutsideAngular(() => this.start()));
  }

  private start(): void {
    const element = this.host.nativeElement as HTMLElement;
    const canvas = element.querySelector('canvas') as HTMLCanvasElement;
    const context = canvas.getContext('2d');
    if (!context) return;

    // Capa con la malla en reposo, pintada una vez por tamaño y tema.
    const still = document.createElement('canvas');
    const stillContext = still.getContext('2d');
    if (!stillContext) return;

    const interactive = !prefersReducedMotion();
    const fine = hasFinePointer();
    // Retina a 1.5x: los puntos se ven igual de nítidos y el canvas pesa la mitad.
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);

    // El puntero se guarda en coordenadas de ventana; se pasa a coordenadas del
    // canvas una vez por frame, no en cada evento.
    const pointer = { clientX: -9999, clientY: -9999, x: -9999, y: -9999, active: false };
    let waves: Wave[] = [];
    let releaseTimer = 0;
    let width = 0;
    let height = 0;
    let count = 0;
    let baseX = new Float32Array(0);
    let baseY = new Float32Array(0);
    let posX = new Float32Array(0);
    let posY = new Float32Array(0);
    let frame = 0;
    let visible = true;
    let ink = '';

    const near: number[] = [];
    const dotBuckets: number[][] = Array.from({ length: BUCKETS }, () => []);
    const lineBuckets: number[][] = Array.from({ length: BUCKETS }, () => []);

    const readInk = () =>
      document.documentElement.classList.contains('theme-dark') ? '236, 236, 236' : '46, 46, 46';

    const paintStill = () => {
      still.width = canvas.width;
      still.height = canvas.height;
      stillContext.setTransform(ratio, 0, 0, ratio, 0, 0);
      stillContext.fillStyle = `rgba(${ink}, ${BASE_ALPHA})`;
      stillContext.beginPath();
      for (let i = 0; i < count; i++) {
        stillContext.moveTo(baseX[i] + BASE_RADIUS, baseY[i]);
        stillContext.arc(baseX[i], baseY[i], BASE_RADIUS, 0, Math.PI * 2);
      }
      stillContext.fill();
    };

    const build = () => {
      width = element.clientWidth;
      height = element.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const gap = this.gap();
      const columns = Math.max(Math.ceil((width - gap / 2) / gap), 0);
      const rows = Math.max(Math.ceil((height - gap / 2) / gap), 0);
      count = columns * rows;
      baseX = new Float32Array(count);
      baseY = new Float32Array(count);
      let i = 0;
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++, i++) {
          baseX[i] = gap / 2 + column * gap;
          baseY[i] = gap / 2 + row * gap;
        }
      }
      posX = baseX.slice();
      posY = baseY.slice();
      ink = readInk();
      paintStill();
      draw();
    };

    /** Dibuja un frame. Devuelve `true` si algo sigue en movimiento. */
    const draw = (): boolean => {
      const rect = element.getBoundingClientRect();
      pointer.x = pointer.clientX - rect.left;
      pointer.y = pointer.clientY - rect.top;

      context.clearRect(0, 0, width, height);
      context.drawImage(still, 0, 0, width, height);

      const radius = this.radius();
      const radiusSq = radius * radius;
      const now = performance.now();
      waves = waves.filter((wave) => now - wave.start < WAVE_LIFE);
      // Sigue animando mientras haya ondas o algún punto no haya llegado a su
      // destino; con el cursor quieto el frame queda igual y el ciclo se apaga.
      let moving = waves.length > 0;

      near.length = 0;
      for (const bucket of dotBuckets) bucket.length = 0;

      for (let i = 0; i < count; i++) {
        const bx = baseX[i];
        const by = baseY[i];
        let force = 0;
        let offsetX = 0;
        let offsetY = 0;

        if (pointer.active) {
          const dx = bx - pointer.x;
          const dy = by - pointer.y;
          const distanceSq = dx * dx + dy * dy;
          // Descarte barato: sin raíz cuadrada para los puntos fuera del radio.
          if (distanceSq < radiusSq && distanceSq > 0) {
            const distance = Math.sqrt(distanceSq);
            force = (1 - distance / radius) ** 2;
            offsetX = (dx / distance) * force * 22;
            offsetY = (dy / distance) * force * 22;
          }
        }

        // Frente de onda: empuja hacia afuera a los puntos que alcanza.
        let glow = 0;
        for (const wave of waves) {
          const age = now - wave.start;
          const front = age * WAVE_SPEED;
          const wx = bx - wave.x;
          const wy = by - wave.y;
          const outer = front + WAVE_BAND;
          const distanceSq = wx * wx + wy * wy;
          if (distanceSq > outer * outer) continue;
          const wd = Math.sqrt(distanceSq) || 1;
          const band = 1 - Math.abs(wd - front) / WAVE_BAND;
          if (band <= 0) continue;
          const strength = Math.sin((band * Math.PI) / 2) * (1 - age / WAVE_LIFE);
          offsetX += (wx / wd) * strength * 14;
          offsetY += (wy / wd) * strength * 14;
          if (strength > glow) glow = strength;
        }

        // Acerca el punto a su destino; si ya casi llegó, lo fija ahí para que
        // la malla pueda quedar en reposo y el ciclo se detenga.
        const targetX = bx + offsetX;
        const targetY = by + offsetY;
        const toX = targetX - posX[i];
        const toY = targetY - posY[i];
        if (Math.abs(toX) + Math.abs(toY) > 0.05) {
          moving = true;
          posX[i] += toX * 0.16;
          posY[i] += toY * 0.16;
        } else {
          posX[i] = targetX;
          posY[i] = targetY;
        }
        const displaced = Math.abs(posX[i] - bx) + Math.abs(posY[i] - by) > 0.05;

        const emphasis = Math.max(force * 0.6, glow * 0.5);
        if (!displaced && emphasis < 0.01) continue; // ya está pintado en la capa quieta

        // Borra el punto de su sitio original en la copia de la capa quieta.
        context.clearRect(bx - 1.6, by - 1.6, 3.2, 3.2);
        const level = Math.min(Math.round((emphasis / 0.6) * (BUCKETS - 1)), BUCKETS - 1);
        dotBuckets[level].push(i, force + glow * 0.9);
        if (force > 0.04) near.push(i);
      }

      // Puntos desplazados, un lote por nivel de opacidad.
      for (let level = 0; level < BUCKETS; level++) {
        const bucket = dotBuckets[level];
        if (!bucket.length) continue;
        context.fillStyle = `rgba(${ink}, ${BASE_ALPHA + (level / (BUCKETS - 1)) * 0.6})`;
        context.beginPath();
        for (let k = 0; k < bucket.length; k += 2) {
          const i = bucket[k];
          const r = BASE_RADIUS + bucket[k + 1] * 1.6;
          context.moveTo(posX[i] + r, posY[i]);
          context.arc(posX[i], posY[i], r, 0, Math.PI * 2);
        }
        context.fill();
      }

      // Conexiones entre los nodos cercanos al puntero, también por lotes.
      if (near.length > 1) {
        const reach = this.gap() * 1.6;
        const reachSq = reach * reach;
        for (const bucket of lineBuckets) bucket.length = 0;
        for (let a = 0; a < near.length; a++) {
          const i = near[a];
          for (let b = a + 1; b < near.length; b++) {
            const j = near[b];
            const dx = posX[i] - posX[j];
            const dy = posY[i] - posY[j];
            const distanceSq = dx * dx + dy * dy;
            if (distanceSq >= reachSq) continue;
            const level = Math.min(Math.floor((1 - Math.sqrt(distanceSq) / reach) * BUCKETS), BUCKETS - 1);
            lineBuckets[level].push(i, j);
          }
        }
        context.lineWidth = 0.6;
        for (let level = 0; level < BUCKETS; level++) {
          const bucket = lineBuckets[level];
          if (!bucket.length) continue;
          context.strokeStyle = `rgba(${ink}, ${0.2 * ((level + 0.5) / BUCKETS)})`;
          context.beginPath();
          for (let k = 0; k < bucket.length; k += 2) {
            context.moveTo(posX[bucket[k]], posY[bucket[k]]);
            context.lineTo(posX[bucket[k + 1]], posY[bucket[k + 1]]);
          }
          context.stroke();
        }
      }

      return moving;
    };

    // El ciclo se apaga solo cuando la malla vuelve al reposo, y se reanuda con
    // el siguiente movimiento, clic o toque.
    const loop = () => {
      const moving = draw();
      frame = visible && moving ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => {
      if (visible && !frame) frame = requestAnimationFrame(loop);
    };

    const isInside = (clientX: number, clientY: number) => {
      const rect = element.getBoundingClientRect();
      return clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
    };

    const onMove = (event: PointerEvent) => {
      const mouse = event.pointerType === 'mouse';
      if (!fine && mouse) return;
      if (!mouse && !(event.buttons > 0 || event.pressure > 0)) return;
      pointer.clientX = event.clientX;
      pointer.clientY = event.clientY;
      pointer.active = true;
      wake();
    };

    // El mouse sale de la ventana: la malla vuelve a su sitio.
    const onOut = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && !event.relatedTarget) {
        pointer.active = false;
        wake();
      }
    };

    const onDown = (event: PointerEvent) => {
      if (!visible || !isInside(event.clientX, event.clientY)) return;
      const rect = element.getBoundingClientRect();
      waves = [...waves.slice(-3), { x: event.clientX - rect.left, y: event.clientY - rect.top, start: performance.now() }];
      if (event.pointerType !== 'mouse') {
        pointer.clientX = event.clientX;
        pointer.clientY = event.clientY;
        pointer.active = true;
      }
      wake();
    };

    // Con el dedo, el puntero se suelta un momento después de levantarlo.
    const onUp = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') return;
      window.clearTimeout(releaseTimer);
      releaseTimer = window.setTimeout(() => {
        pointer.active = false;
        wake();
      }, 350);
    };

    let resizeFrame = 0;
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(build);
    });
    resize.observe(element);

    // Al cambiar de tema, repintar la capa quieta con la nueva tinta.
    const themeWatch = new MutationObserver(() => {
      const next = readInk();
      if (next === ink) return;
      ink = next;
      paintStill();
      draw();
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    build();

    const cleanup = () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      window.clearTimeout(releaseTimer);
      resize.disconnect();
      themeWatch.disconnect();
    };

    if (!interactive) {
      this.destroyRef.onDestroy(cleanup);
      return;
    }

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      wake();
    });
    visibility.observe(element);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
    document.addEventListener('pointerout', onOut, { passive: true });

    this.destroyRef.onDestroy(() => {
      cleanup();
      visibility.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      document.removeEventListener('pointerout', onOut);
    });
  }
}
