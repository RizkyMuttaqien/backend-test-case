import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../database/prisma.service.js';
import { Member } from '../../domain/entities/member.entity.js';
import { IMemberRepository } from '../../domain/interfaces/member.repository.interface.js';

@Injectable()
export class PrismaMemberRepository implements IMemberRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Member[]> {
    const members = await this.prisma.member.findMany({
      include: {
        borrowings: {
          where: { returnedAt: null },
        },
      },
    });

    return members.map(
      (member) =>
        new Member(
          member.code,
          member.name,
          member.penaltyEndDate,
          member.borrowings.length,
        ),
    );
  }

  async findByCode(code: string): Promise<Member | null> {
    const member = await this.prisma.member.findUnique({
      where: { code },
      include: {
        borrowings: {
          where: { returnedAt: null },
        },
      },
    });

    if (!member) return null;

    return new Member(
      member.code,
      member.name,
      member.penaltyEndDate,
      member.borrowings.length,
    );
  }

  async updatePenalty(
    memberCode: string,
    penaltyEndDate: Date | null,
  ): Promise<void> {
    await this.prisma.member.update({
      where: { code: memberCode },
      data: { penaltyEndDate },
    });
  }
}
