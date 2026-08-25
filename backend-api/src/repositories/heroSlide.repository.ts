import { BaseRepository } from './base.repository';
import { HeroSlideModel, IHeroSlideDocument } from '../models/heroSlide.model';

export class HeroSlideRepository extends BaseRepository<IHeroSlideDocument> {
  constructor() {
    super(HeroSlideModel);
  }
}

export const heroSlideRepository = new HeroSlideRepository();
