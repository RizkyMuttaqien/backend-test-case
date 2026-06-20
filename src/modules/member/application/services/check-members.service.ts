import { Inject, Injectable } from '@nestjs/common';
import { MEMBER_REPOSITORY } from '../../domain/interfaces/member.repository.interface.js';
import type { IMemberRepository } from '../../domain/interfaces/member.repository.interface.js';

@Injectable()
export class CheckMembersService {
  constructor(
    @Inject(MEMBER_REPOSITORY)
    private readonly memberRepo: IMemberRepository,
  ) {}

  async execute() {
    const members = await this.memberRepo.findAll();

    return members.map((member) => ({
      code: member.code,
      name: member.name,
      isPenalized: member.isPenalized(),
      penaltyEndDate: member.penaltyEndDate
        ? member.penaltyEndDate.toISOString().split('T')[0]
        : null,
      borrowedBooksCount: member.borrowedBooksCount,
    }));
  }
}
