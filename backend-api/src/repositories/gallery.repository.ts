import { BaseRepository } from './base.repository';
import { GalleryModel, IGalleryItemDocument } from '../models/gallery.model';

export class GalleryRepository extends BaseRepository<IGalleryItemDocument> {
  constructor() {
    super(GalleryModel);
  }
}

export const galleryRepository = new GalleryRepository();
