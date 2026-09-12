import { Injectable, inject } from '@angular/core';
import { LanguageCode, NavItem } from '../entities';
import { ProfileRepository } from '../repositories';

@Injectable({ providedIn: 'root' })
export class GetMenuItemsUseCase {
  private readonly profile = inject(ProfileRepository);

  execute(language: LanguageCode): readonly NavItem[] {
    return this.profile.getMenuItems(language);
  }
}
