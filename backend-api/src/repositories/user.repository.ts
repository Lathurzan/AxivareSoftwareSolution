import { BaseRepository } from './base.repository';
import { UserModel, IUserDocument } from '../models/user.model';

export class UserRepository extends BaseRepository<IUserDocument> {
  constructor() {
    super(UserModel);
  }

  public async findByEmail(email: string): Promise<IUserDocument | null> {
    return this.findOne({ email: email.toLowerCase() });
  }

  public async updateRefreshToken(id: string, refreshToken: string | null): Promise<IUserDocument | null> {
    return this.updateById(id, { refreshToken, lastLoginAt: new Date() });
  }
}

export const userRepository = new UserRepository();
