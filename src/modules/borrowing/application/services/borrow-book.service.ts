import { Inject, Injectable } from '@nestjs/common';
import { BOOK_REPOSITORY } from '../../../book/domain/interfaces/book.repository.interface.js';
import type { IBookRepository } from '../../../book/domain/interfaces/book.repository.interface.js';
import { MEMBER_REPOSITORY } from '../../../member/domain/interfaces/member.repository.interface.js';
import type { IMemberRepository } from '../../../member/domain/interfaces/member.repository.interface.js';
import { BORROWING_REPOSITORY } from '../../domain/interfaces/borrowing.repository.interface.js';
import type { IBorrowingRepository } from '../../domain/interfaces/borrowing.repository.interface.js';
import { BorrowingDomainValidator } from '../../domain/validators/borrowing-domain.validator.js';

@Injectable()
export class BorrowBookService {
  private readonly validator = new BorrowingDomainValidator();

  constructor(
    @Inject(BOOK_REPOSITORY)
    private readonly bookRepo: IBookRepository,
    @Inject(MEMBER_REPOSITORY)
    private readonly memberRepo: IMemberRepository,
    @Inject(BORROWING_REPOSITORY)
    private readonly borrowingRepo: IBorrowingRepository,
  ) {}

  async execute(memberCode: string, bookCode: string) {
    const member = await this.memberRepo.findByCode(memberCode);
    if (!member)
      throw new Error(`Member dengan kode "${memberCode}" tidak ditemukan.`);

    const book = await this.bookRepo.findByCode(bookCode);
    if (!book)
      throw new Error(`Buku dengan kode "${bookCode}" tidak ditemukan.`);

    const existingBorrowing =
      await this.borrowingRepo.findActiveBorrowingByBook(bookCode);

    this.validator.validateBorrow(member, book, existingBorrowing);

    const borrowing = await this.borrowingRepo.createBorrowing(
      memberCode,
      bookCode,
    );

    return {
      message: `Member ${member.name} (${member.code}) berhasil meminjam buku "${book.title}" (${book.code}).`,
      borrowing: {
        id: borrowing.id,
        memberCode: borrowing.memberCode,
        bookCode: borrowing.bookCode,
        borrowedAt: borrowing.borrowedAt,
      },
    };
  }
}
