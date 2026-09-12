import { Injectable, inject } from '@angular/core';
import { ContactMessage, ContactResult } from '../../domain/entities';
import { ContactRepository } from '../../domain/repositories';
import { ContactApiDataSource } from '../datasources/remote/contact-api.datasource';

@Injectable()
export class ContactRepositoryImpl extends ContactRepository {
  private readonly api = inject(ContactApiDataSource);

  async send(message: ContactMessage): Promise<ContactResult> {
    try {
      const ok = await this.api.send(message);
      return ok ? { status: 'success' } : { status: 'failure', reason: 'server' };
    } catch {
      return { status: 'failure', reason: 'network' };
    }
  }
}
