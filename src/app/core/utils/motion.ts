/**
 * Preferencias del dispositivo que deciden si una interacción se activa.
 *
 * Las capas interactivas (cursor, campo de puntos, imanes, inclinación) son
 * decoración: si el usuario pidió menos movimiento o no tiene un puntero fino,
 * simplemente no se montan y el sitio sigue funcionando igual.
 */
function matches(query: string): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia(query).matches
    : false;
}

export function prefersReducedMotion(): boolean {
  return matches('(prefers-reduced-motion: reduce)');
}

export function hasFinePointer(): boolean {
  return matches('(hover: hover) and (pointer: fine)');
}

/** Interpolación lineal, para que lo que sigue al puntero lo haga con inercia. */
export function lerp(from: number, to: number, amount: number): number {
  return from + (to - from) * amount;
}
