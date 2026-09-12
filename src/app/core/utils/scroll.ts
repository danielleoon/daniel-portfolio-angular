/** Desplaza suavemente hasta un elemento, como `Scrollable.ensureVisible`. */
export function scrollToElement(element: Element | null, offset = 0): void {
  if (!element) {
    return;
  }

  const top = element.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}
