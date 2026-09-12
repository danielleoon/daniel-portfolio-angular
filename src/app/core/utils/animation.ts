/**
 * Traducción de las curvas y duraciones de Flutter a CSS.
 *
 * En Flutter un `AnimationController` dura D y cada pieza se recorta con
 * `Interval(begin, end)`. En CSS eso es una animación con
 * `delay = begin * D` y `duration = (end - begin) * D`, así que
 * `intervalTiming()` hace exactamente esa conversión y conserva los tiempos
 * originales al milisegundo.
 */
export const Curves = {
  linear: 'linear',
  ease: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
  easeIn: 'cubic-bezier(0.42, 0, 1, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.58, 1)',
  easeInOut: 'cubic-bezier(0.42, 0, 0.58, 1)',
  fastOutSlowIn: 'cubic-bezier(0.4, 0, 0.2, 1)',
  fastLinearToSlowEaseIn: 'cubic-bezier(0.18, 1, 0.04, 1)',
  decelerate: 'cubic-bezier(0, 0, 0.2, 1)',
} as const;

export type CurveName = keyof typeof Curves;

/** Duraciones de `values/animations.dart`, en milisegundos. */
export const Durations = {
  slideLong: 700,
  slideShort: 550,
  switcher: 400,
  wave: 1000,
  emailSnackBar: 3500,
  hover: 300,
  pageSlider: 1250,
} as const;

export interface Timing {
  readonly delay: number;
  readonly duration: number;
  readonly easing: string;
}

/** Convierte `Interval(begin, end, curve)` sobre un controller de `total` ms. */
export function intervalTiming(
  total: number,
  begin: number,
  end: number,
  curve: CurveName = 'fastOutSlowIn',
): Timing {
  return {
    delay: Math.round(total * begin),
    duration: Math.round(total * (end - begin)),
    easing: Curves[curve],
  };
}

/** Serializa un `Timing` al shorthand de `transition` / `animation`. */
export function toCssTiming(timing: Timing): string {
  return `${timing.duration}ms ${timing.easing} ${timing.delay}ms`;
}

/** Respeta la preferencia del sistema, igual que `disableAnimations` en Flutter. */
export function prefersReducedMotion(): boolean {
  return (
    typeof matchMedia === 'function' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
