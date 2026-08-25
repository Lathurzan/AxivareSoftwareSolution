import { BaseRepository } from './base.repository';
import { JobApplicationModel, IJobApplicationDocument } from '../models/jobApplication.model';

export class JobApplicationRepository extends BaseRepository<IJobApplicationDocument> {
  constructor() {
    super(JobApplicationModel);
  }

  public async findByCareerId(careerId: string): Promise<IJobApplicationDocument[]> {
    return this.findMany({ careerId });
  }
}

export const jobApplicationRepository = new JobApplicationRepository();
