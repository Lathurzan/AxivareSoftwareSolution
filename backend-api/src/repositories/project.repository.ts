import { BaseRepository } from './base.repository';
import { ProjectModel, IProjectDocument } from '../models/project.model';

export class ProjectRepository extends BaseRepository<IProjectDocument> {
  constructor() {
    super(ProjectModel);
  }

  public async findBySlug(slug: string): Promise<IProjectDocument | null> {
    return this.findOne({ slug });
  }

  public async findFeatured(): Promise<IProjectDocument[]> {
    return this.findMany({ featured: true });
  }
}

export const projectRepository = new ProjectRepository();
