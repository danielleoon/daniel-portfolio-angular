import { Injectable } from '@angular/core';
import { ContactMessage, ContactResult } from '../../domain/entities';
import { ContactRepository } from '../../domain/repositories';
import { ContactInfo } from '../datasources/local/ui-text.datasource';

/**
 * Abre el cliente de correo del visitante con el mensaje ya redactado.
 *
 * Es lo que hace el portafolio original: aunque el proyecto Flutter conservaba
 * un cliente HTTP para un endpoint de contacto, el formulario terminaba
 * construyendo un `mailto:`. Se mantiene ese comportamiento para no depender de
 * un servicio externo que podría estar caído.
 */
@Injectable()
export class ContactRepositoryImpl extends ContactRepository {
  async send(message: ContactMessage): Promise<ContactResult> {
    try {
      const subject = `Contacto desde portafolio | ${message.subject.trim()}`;
      const body = [
        'Hola Daniel,',
        '',
        'Te escribo desde tu portafolio porque me gustaria contactarte.',
        '',
        'Mis datos',
        `- Nombre: ${message.name.trim()}`,
        `- Correo: ${message.email.trim()}`,
        `- Asunto: ${message.subject.trim()}`,
        '',
        'Mensaje:',
        message.message.trim(),
        '',
        '---',
        'Quedo atento(a) a tu respuesta.',
        '',
      ].join('\n');

      const url = `mailto:${ContactInfo.email}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(body)}`;

      window.location.href = url;
      return { status: 'success' };
    } catch {
      return { status: 'failure', reason: 'network' };
    }
  }
}
