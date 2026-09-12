/** Puerto para descargar un archivo servido por la propia app (el CV). */
export abstract class FileDownloaderRepository {
  abstract download(path: string, fileName: string): Promise<void>;
}
