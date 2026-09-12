import { Injectable } from '@angular/core';
import { FileDownloaderRepository } from '../../domain/repositories';

/**
 * Descarga por Blob para forzar el `download` incluso cuando el navegador
 * preferiría abrir el PDF en una pestaña. Equivale a `downloadFromAssets`.
 */
@Injectable()
export class FileDownloaderRepositoryImpl extends FileDownloaderRepository {
  async download(path: string, fileName: string): Promise<void> {
    const response = await fetch(path);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = fileName;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }
}
