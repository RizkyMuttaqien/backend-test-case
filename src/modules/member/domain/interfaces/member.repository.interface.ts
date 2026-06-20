import { Member } from '../entities/member.entity.js';

export const MEMBER_REPOSITORY = Symbol('MEMBER_REPOSITORY');

export interface IMemberRepository {
  findAll(): Promise<Member[]>;
  findByCode(code: string): Promise<Member | null>;
  updatePenalty(memberCode: string, penaltyEndDate: Date | null): Promise<void>;
}
