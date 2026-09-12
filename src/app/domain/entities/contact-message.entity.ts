/** Mensaje que el visitante envía desde la página de contacto. */
export interface ContactMessage {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}

/** Resultado de intentar enviar el mensaje. */
export type ContactResult =
  | { readonly status: 'success' }
  | { readonly status: 'failure'; readonly reason: 'server' | 'network' };
