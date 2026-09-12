import { Injectable } from '@angular/core';
import {
  Certification,
  Experience,
  LanguageCode,
  NavItem,
  SocialLink,
} from '../../domain/entities';
import { ProfileRepository } from '../../domain/repositories';
import { ProfileDataSource } from '../datasources/local/profile.datasource';

@Injectable()
export class ProfileRepositoryImpl extends ProfileRepository {
  getMenuItems(language: LanguageCode): readonly NavItem[] {
    return ProfileDataSource.menuItems(language);
  }

  getSocialLinks(language: LanguageCode): readonly SocialLink[] {
    return ProfileDataSource.socialLinks(language);
  }

  getExperience(language: LanguageCode): readonly Experience[] {
    return ProfileDataSource.experience(language);
  }

  getCertifications(language: LanguageCode): readonly Certification[] {
    return ProfileDataSource.certifications(language);
  }

  getMobileTechnologies(): readonly string[] {
    return ProfileDataSource.mobileTechnologies();
  }

  getOtherTechnologies(): readonly string[] {
    return ProfileDataSource.otherTechnologies();
  }

  getResume(): { path: string; fileName: string } {
    return ProfileDataSource.resume();
  }
}
