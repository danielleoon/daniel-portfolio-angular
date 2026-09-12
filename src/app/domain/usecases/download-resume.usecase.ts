import { Injectable, inject } from '@angular/core';
import { FileDownloaderRepository, ProfileRepository } from '../repositories';

/** Descarga el PDF del CV, equivalente a `Functions.downloadFromAssets`. */
@Injectable({ providedIn: 'root' })
export class DownloadResumeUseCase {
  private readonly profile = inject(ProfileRepository);
  private readonly downloader = inject(FileDownloaderRepository);

  execute(): Promise<void> {
    const resume = this.profile.getResume();
    return this.downloader.download(resume.path, resume.fileName);
  }
}
