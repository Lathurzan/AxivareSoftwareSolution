import { BaseRepository } from './base.repository';
import { TeamMemberModel, ITeamMemberDocument } from '../models/teamMember.model';

export class TeamMemberRepository extends BaseRepository<ITeamMemberDocument> {
  constructor() {
    super(TeamMemberModel);
  }
}

export const teamMemberRepository = new TeamMemberRepository();
