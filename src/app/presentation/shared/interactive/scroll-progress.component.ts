import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  inject,
} from '@angular/core';

/** Línea fina en el borde superior que avanza con la lectura de la página. */
@Component({
  selector: 'app-scroll-progress',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<span class="bar"></span>',
  styles: `
    :host { position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 950; pointer-events: none; }
    .bar {
      display: block; height: 100%; width: 100%;
      background: rgb(var(--ink) / 0.55);
      transform-origin: left center; transform: scaleX(0); will-change: transform;
    }
  `,
})
export class ScrollProgressComponent {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const bar = this.host.nativeElement.querySelector('.bar') as HTMLElement;
      let frame = 0;
      // La altura total solo cambia cuando cambia el contenido o la ventana: se
      // mide con un ResizeObserver en lugar de leerla en cada scroll.
      let max = 0;
      const measure = () => {
        max = document.documentElement.scrollHeight - window.innerHeight;
        schedule();
      };
      const update = () => {
        frame = 0;
        const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        bar.style.transform = `scaleX(${progress})`;
      };
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      this.zone.runOutsideAngular(() => {
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', measure, { passive: true });
      });
      const resize = new ResizeObserver(measure);
      resize.observe(document.body);
      measure();
      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', measure);
        resize.disconnect();
        cancelAnimationFrame(frame);
      });
    });
  }
}
