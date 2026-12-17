import { Injectable, inject } from '@angular/core';
import { FileDownloaderRepository, LocalizationRepository, ProfileRepository } from '../repositories';

/** Descarga el PDF del CV, equivalente a `Functions.downloadFromAssets`. */
@Injectable({ providedIn: 'root' })
export class DownloadResumeUseCase {
  private readonly profile = inject(ProfileRepository);
  private readonly downloader = inject(FileDownloaderRepository);
  private readonly localization = inject(LocalizationRepository);

  execute(): Promise<void> {
    const resume = this.profile.getResume(this.localization.getLanguage());
    return this.downloader.download(resume.path, resume.fileName);
  }
}
