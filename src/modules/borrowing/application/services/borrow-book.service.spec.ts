import { BorrowBookService } from './borrow-book.service';
import { Book } from '../../../book/domain/entities/book.entity';
import { Member } from '../../../member/domain/entities/member.entity';
import { Borrowing } from '../../domain/entities/borrowing.entity';
import { IBookRepository } from '../../../book/domain/interfaces/book.repository.interface';
import { IMemberRepository } from '../../../member/domain/interfaces/member.repository.interface';
import { IBorrowingRepository } from '../../domain/interfaces/borrowing.repository.interface';

describe('BorrowBookService', () => {
  let service: BorrowBookService;
  let bookRepoMock: jest.Mocked<IBookRepository>;
  let memberRepoMock: jest.Mocked<IMemberRepository>;
  let borrowingRepoMock: jest.Mocked<IBorrowingRepository>;
  let createBorrowingMock: jest.Mock;

  beforeEach(() => {
    bookRepoMock = {
      findByCode: jest.fn(),
    } as unknown as jest.Mocked<IBookRepository>;
    memberRepoMock = {
      findByCode: jest.fn(),
    } as unknown as jest.Mocked<IMemberRepository>;

    createBorrowingMock = jest.fn();
    borrowingRepoMock = {
      findActiveBorrowingByBook: jest.fn(),
      createBorrowing: createBorrowingMock,
    } as unknown as jest.Mocked<IBorrowingRepository>;

    service = new BorrowBookService(
      bookRepoMock,
      memberRepoMock,
      borrowingRepoMock,
    );
  });

  it('seharusnya sukses melakukan peminjaman buku', async () => {
    const member = new Member('M-1', 'John Doe');
    const book = new Book('B-1', 'Title', 'Author', 1);

    memberRepoMock.findByCode.mockResolvedValue(member);
    bookRepoMock.findByCode.mockResolvedValue(book);
    borrowingRepoMock.findActiveBorrowingByBook.mockResolvedValue(null);
    borrowingRepoMock.createBorrowing.mockResolvedValue(
      new Borrowing(1, 'M-1', 'B-1', new Date()),
    );

    const result = await service.execute('M-1', 'B-1');
    expect(result.message).toContain('berhasil meminjam buku');
    expect(createBorrowingMock).toHaveBeenCalledWith('M-1', 'B-1');
  });

  it('seharusnya gagal jika member tidak ditemukan', async () => {
    memberRepoMock.findByCode.mockResolvedValue(null);
    await expect(service.execute('M-unknown', 'B-1')).rejects.toThrow(
      /tidak ditemukan/,
    );
  });
});
