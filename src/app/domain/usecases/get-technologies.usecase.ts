import { Injectable, inject } from '@angular/core';
import { ProfileRepository } from '../repositories';

/** Stacks mostrados en la sección "Lo que uso" de Sobre mí. */
@Injectable({ providedIn: 'root' })
export class GetTechnologiesUseCase {
  private readonly profile = inject(ProfileRepository);

  execute(): { readonly mobile: readonly string[]; readonly other: readonly string[] } {
    return {
      mobile: this.profile.getMobileTechnologies(),
      other: this.profile.getOtherTechnologies(),
    };
  }
}
