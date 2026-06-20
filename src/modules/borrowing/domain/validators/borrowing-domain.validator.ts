import { Book } from '../../../book/domain/entities/book.entity.js';
import { Member } from '../../../member/domain/entities/member.entity.js';
import { Borrowing } from '../entities/borrowing.entity.js';

export class BorrowingDomainValidator {
  validateBorrow(
    member: Member,
    book: Book,
    existingBorrowingForBook: Borrowing | null,
  ): void {
    if (member.isPenalized()) {
      throw new Error(
        `Member ${member.code} terkena penalty hingga ${member.penaltyEndDate!.toISOString().split('T')[0]}.`,
      );
    }

    if (!member.canBorrow()) {
      throw new Error(`Member ${member.code} sudah meminjam 2 buku.`);
    }

    if (!book.isAvailable()) {
      throw new Error(`Stok Buku "${book.title}" (${book.code}) sudah habis.`);
    }

    if (existingBorrowingForBook) {
      throw new Error(
        `Buku "${book.title}" (${book.code}) sedang dipinjam oleh member ${existingBorrowingForBook.memberCode}.`,
      );
    }
  }

  validateReturn(
    borrowing: Borrowing,
    memberCode: string,
    returnDate: Date = new Date(),
  ): Date | null {
    if (borrowing.memberCode !== memberCode) {
      throw new Error(
        `Buku ${borrowing.bookCode} tidak sedang dipinjam oleh member ${memberCode}.`,
      );
    }
    return borrowing.calculatePenaltyEndDate(returnDate);
  }
}
