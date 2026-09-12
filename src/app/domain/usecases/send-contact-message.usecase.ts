import { Injectable, inject } from '@angular/core';
import { ContactMessage, ContactResult } from '../entities';
import { ContactRepository } from '../repositories';

@Injectable({ providedIn: 'root' })
export class SendContactMessageUseCase {
  private readonly contact = inject(ContactRepository);

  execute(message: ContactMessage): Promise<ContactResult> {
    return this.contact.send(message);
  }
}
