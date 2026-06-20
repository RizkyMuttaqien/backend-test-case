import { Inject, Injectable } from '@nestjs/common';
import { MEMBER_REPOSITORY } from '../../../member/domain/interfaces/member.repository.interface.js';
import type { IMemberRepository } from '../../../member/domain/interfaces/member.repository.interface.js';
import { BORROWING_REPOSITORY } from '../../domain/interfaces/borrowing.repository.interface.js';
import type { IBorrowingRepository } from '../../domain/interfaces/borrowing.repository.interface.js';
import { BorrowingDomainValidator } from '../../domain/validators/borrowing-domain.validator.js';

@Injectable()
export class ReturnBookService {
  private readonly validator = new BorrowingDomainValidator();

  constructor(
    @Inject(MEMBER_REPOSITORY)
    private readonly memberRepo: IMemberRepository,
    @Inject(BORROWING_REPOSITORY)
    private readonly borrowingRepo: IBorrowingRepository,
  ) {}

  async execute(memberCode: string, bookCode: string) {
    const member = await this.memberRepo.findByCode(memberCode);
    if (!member)
      throw new Error(`Member dengan kode "${memberCode}" tidak ditemukan.`);

    const activeBorrowings =
      await this.borrowingRepo.findActiveBorrowingsByMember(memberCode);
    const borrowing = activeBorrowings.find((b) => b.bookCode === bookCode);

    if (!borrowing)
      throw new Error(
        `Member ${memberCode} tidak sedang meminjam buku "${bookCode}".`,
      );

    const returnDate = new Date();
    const penaltyEndDate = this.validator.validateReturn(
      borrowing,
      memberCode,
      returnDate,
    );

    await this.borrowingRepo.returnBorrowing(borrowing.id, returnDate);

    if (penaltyEndDate) {
      await this.memberRepo.updatePenalty(memberCode, penaltyEndDate);
    }

    const isOverdue = penaltyEndDate !== null;
    return {
      message: isOverdue
        ? `Buku "${bookCode}" dikembalikan TERLAMBAT. Member ${member.name} (${memberCode}) dikenakan penalty hingga ${penaltyEndDate.toISOString().split('T')[0]}.`
        : `Buku "${bookCode}" berhasil dikembalikan oleh member ${member.name} (${memberCode}).`,
      isOverdue,
      penaltyEndDate: penaltyEndDate
        ? penaltyEndDate.toISOString().split('T')[0]
        : null,
      returnedAt: returnDate,
    };
  }
}
