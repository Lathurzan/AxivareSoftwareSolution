import { BaseRepository } from './base.repository';
import { TechnologyModel, ITechnologyDocument } from '../models/technology.model';

export class TechnologyRepository extends BaseRepository<ITechnologyDocument> {
  constructor() {
    super(TechnologyModel);
  }
}

export const technologyRepository = new TechnologyRepository();
