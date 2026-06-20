import { ReturnBookService } from './return-book.service';
import { Member } from '../../../member/domain/entities/member.entity';
import { Borrowing } from '../../domain/entities/borrowing.entity';
import { IMemberRepository } from '../../../member/domain/interfaces/member.repository.interface';
import { IBorrowingRepository } from '../../domain/interfaces/borrowing.repository.interface';

describe('ReturnBookService', () => {
  let service: ReturnBookService;
  let memberRepoMock: jest.Mocked<IMemberRepository>;
  let borrowingRepoMock: jest.Mocked<IBorrowingRepository>;

  let returnBorrowingMock: jest.Mock;
  let updatePenaltyMock: jest.Mock;

  beforeEach(() => {
    updatePenaltyMock = jest.fn();
    returnBorrowingMock = jest.fn();

    memberRepoMock = {
      findByCode: jest.fn(),
      updatePenalty: updatePenaltyMock,
    } as unknown as jest.Mocked<IMemberRepository>;

    borrowingRepoMock = {
      findActiveBorrowingsByMember: jest.fn(),
      returnBorrowing: returnBorrowingMock,
    } as unknown as jest.Mocked<IBorrowingRepository>;
  });

  it('seharusnya sukses mengembalikan buku tanpa penalty', async () => {
    const member = new Member('M-1', 'John Doe');
    const borrowing = new Borrowing(1, 'M-1', 'B-1', new Date());

    memberRepoMock.findByCode.mockResolvedValue(member);

    borrowingRepoMock.findActiveBorrowingsByMember.mockResolvedValue([
      borrowing,
    ]);

    service = new ReturnBookService(memberRepoMock, borrowingRepoMock);

    const result = await service.execute('M-1', 'B-1');

    expect(result.isOverdue).toBe(false);
    expect(returnBorrowingMock).toHaveBeenCalled();
    expect(updatePenaltyMock).not.toHaveBeenCalled();
  });

  it('seharusnya sukses mengembalikan buku dan memberikan penalty jika overdue', async () => {
    const member = new Member('M-1', 'John Doe');

    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 10);

    const borrowing = new Borrowing(1, 'M-1', 'B-1', pastDate);

    memberRepoMock.findByCode.mockResolvedValue(member);

    borrowingRepoMock.findActiveBorrowingsByMember.mockResolvedValue([
      borrowing,
    ]);

    service = new ReturnBookService(memberRepoMock, borrowingRepoMock);

    const result = await service.execute('M-1', 'B-1');

    expect(result.isOverdue).toBe(true);
    expect(returnBorrowingMock).toHaveBeenCalled();
    expect(updatePenaltyMock).toHaveBeenCalled();
  });
});
