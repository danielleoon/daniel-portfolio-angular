/** Abre un enlace externo en una pestaña nueva, sin exponer `window.opener`. */
export function openExternalLink(url: string): void {
  if (!url) {
    return;
  }

  window.open(url, '_blank', 'noopener,noreferrer');
}
