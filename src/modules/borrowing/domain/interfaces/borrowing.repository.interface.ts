import { Borrowing } from '../entities/borrowing.entity.js';

export const BORROWING_REPOSITORY = Symbol('BORROWING_REPOSITORY');

export interface IBorrowingRepository {
  findActiveBorrowingsByMember(memberCode: string): Promise<Borrowing[]>;
  findActiveBorrowingByBook(bookCode: string): Promise<Borrowing | null>;
  createBorrowing(memberCode: string, bookCode: string): Promise<Borrowing>;
  returnBorrowing(id: number, returnedAt: Date): Promise<Borrowing>;
  countActiveBorrowingsByBook(): Promise<Map<string, number>>;
}
