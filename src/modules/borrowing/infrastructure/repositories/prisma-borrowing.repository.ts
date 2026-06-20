import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../database/prisma.service.js';
import { Borrowing } from '../../domain/entities/borrowing.entity.js';
import { IBorrowingRepository } from '../../domain/interfaces/borrowing.repository.interface.js';

@Injectable()
export class PrismaBorrowingRepository implements IBorrowingRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findActiveBorrowingsByMember(memberCode: string): Promise<Borrowing[]> {
    const b = await this.prisma.borrowing.findMany({
      where: { memberCode, returnedAt: null },
    });

    return b.map(
      (b) =>
        new Borrowing(
          b.id,
          b.memberCode,
          b.bookCode,
          b.borrowedAt,
          b.returnedAt,
        ),
    );
  }

  async findActiveBorrowingByBook(bookCode: string): Promise<Borrowing | null> {
    const b = await this.prisma.borrowing.findFirst({
      where: { bookCode, returnedAt: null },
    });

    if (!b) return null;

    return new Borrowing(
      b.id,
      b.memberCode,
      b.bookCode,
      b.borrowedAt,
      b.returnedAt,
    );
  }

  async createBorrowing(
    memberCode: string,
    bookCode: string,
  ): Promise<Borrowing> {
    const b = await this.prisma.borrowing.create({
      data: { memberCode, bookCode },
    });
    return new Borrowing(
      b.id,
      b.memberCode,
      b.bookCode,
      b.borrowedAt,
      b.returnedAt,
    );
  }

  async returnBorrowing(id: number, returnedAt: Date): Promise<Borrowing> {
    const b = await this.prisma.borrowing.update({
      where: { id },
      data: { returnedAt },
    });
    return new Borrowing(
      b.id,
      b.memberCode,
      b.bookCode,
      b.borrowedAt,
      b.returnedAt,
    );
  }

  async countActiveBorrowingsByBook(): Promise<Map<string, number>> {
    const result = await this.prisma.borrowing.groupBy({
      by: ['bookCode'],
      _count: { id: true },
      where: { returnedAt: null },
    });

    const map = new Map<string, number>();
    result.forEach((r) => map.set(r.bookCode, r._count.id));
    return map;
  }
}
