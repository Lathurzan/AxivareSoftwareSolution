import { BaseRepository } from './base.repository';
import { AdminModel, IAdminDocument } from '../models/admin.model';

export class AdminRepository extends BaseRepository<IAdminDocument> {
  constructor() {
    super(AdminModel);
  }

  public async findByEmail(email: string): Promise<IAdminDocument | null> {
    return this.findOne({ email: email.toLowerCase() });
  }

  public async updateRefreshToken(id: string, refreshToken: string | null): Promise<IAdminDocument | null> {
    return this.updateById(id, { refreshToken, lastLoginAt: new Date() });
  }
}

export const adminRepository = new AdminRepository();
