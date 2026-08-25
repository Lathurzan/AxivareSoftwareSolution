import { BaseRepository } from './base.repository';
import { ClientModel, IClientDocument } from '../models/client.model';

export class ClientRepository extends BaseRepository<IClientDocument> {
  constructor() {
    super(ClientModel);
  }
}

export const clientRepository = new ClientRepository();
