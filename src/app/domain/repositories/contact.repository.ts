import { ContactMessage, ContactResult } from '../entities';

/** Puerto de envío del formulario de contacto. */
export abstract class ContactRepository {
  abstract send(message: ContactMessage): Promise<ContactResult>;
}
