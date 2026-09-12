import { Injectable } from '@angular/core';
import { ContactMessage } from '../../../domain/entities';

const BASE_URL = 'https://portfolio-api-liart.vercel.app/api';
const GET_IN_TOUCH_ENDPOINT = '/getintouch';

/** Cliente HTTP del endpoint de contacto usado por el portafolio original. */
@Injectable()
export class ContactApiDataSource {
  async send(message: ContactMessage): Promise<boolean> {
    const response = await fetch(`${BASE_URL}${GET_IN_TOUCH_ENDPOINT}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
    });

    return response.ok;
  }
}
