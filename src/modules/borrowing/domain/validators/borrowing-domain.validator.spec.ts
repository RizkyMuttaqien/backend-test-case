import { BorrowingDomainValidator } from './borrowing-domain.validator';
import { Member } from '../../../member/domain/entities/member.entity';
import { Book } from '../../../book/domain/entities/book.entity';
import { Borrowing } from '../entities/borrowing.entity';

describe('BorrowingDomainValidator', () => {
  const validator = new BorrowingDomainValidator();

  describe('validateBorrow', () => {
    it('seharusnya melempar error jika member sedang kena penalti', () => {
      const penaltyDate = new Date();
      penaltyDate.setDate(penaltyDate.getDate() + 1);
      const member = new Member('M-1', 'John', penaltyDate);
      const book = new Book('B-1', 'Book', 'Author', 1);

      expect(() => validator.validateBorrow(member, book, null)).toThrow(
        /terkena penalty/,
      );
    });

    it('seharusnya melempar error jika stok buku habis', () => {
      const member = new Member('M-1', 'John', null, 0);
      const book = new Book('B-1', 'Book', 'Author', 1, 1);

      expect(() => validator.validateBorrow(member, book, null)).toThrow(
        /sudah habis/,
      );
    });

    it('seharusnya melempar error jika member sudah pinjam 2 buku', () => {
      const member = new Member('M-1', 'John', null, 2);
      const book = new Book('B-1', 'Book', 'Author', 1);

      expect(() => validator.validateBorrow(member, book, null)).toThrow(
        /sudah meminjam 2 buku/,
      );
    });
  });

  describe('validateReturn', () => {
    it('seharusnya melempar error jika member yang mengembalikan tidak sama dengan peminjam', () => {
      const borrowing = new Borrowing(1, 'M-1', 'B-1', new Date());
      expect(() => validator.validateReturn(borrowing, 'M-2')).toThrow(
        /tidak sedang dipinjam oleh member/,
      );
    });
  });
});
