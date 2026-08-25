import { BaseRepository } from './base.repository';
import { CompanyInformationModel, ICompanyInformationDocument } from '../models/companyInformation.model';

export class CompanyInformationRepository extends BaseRepository<ICompanyInformationDocument> {
  constructor() {
    super(CompanyInformationModel);
  }

  public async getSingleInfo(): Promise<ICompanyInformationDocument | null> {
    return this.findOne({});
  }
}

export const companyInformationRepository = new CompanyInformationRepository();
