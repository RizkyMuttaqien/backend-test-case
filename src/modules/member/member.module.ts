import { Module } from '@nestjs/common';
import { MemberController } from './member.controller.js';
import { CheckMembersService } from './application/services/check-members.service.js';
import { PrismaMemberRepository } from './infrastructure/repositories/prisma-member.repository.js';
import { MEMBER_REPOSITORY } from './domain/interfaces/member.repository.interface.js';

@Module({
  controllers: [MemberController],
  providers: [
    CheckMembersService,
    {
      provide: MEMBER_REPOSITORY,
      useClass: PrismaMemberRepository,
    },
  ],
  exports: [MEMBER_REPOSITORY],
})
export class MemberModule {}
