export class Borrowing {
  static readonly MAX_BORROW_DAYS = 3;
  static readonly PENALTY_DAYS = 2;

  constructor(
    public readonly id: number,
    public readonly memberCode: string,
    public readonly bookCode: string,
    public readonly borrowedAt: Date,
    public readonly returnedAt: Date | null = null,
  ) {}

  isActive(): boolean {
    return this.returnedAt === null;
  }

  isOverdue(referenceDate: Date = new Date()): boolean {
    const diffMs = referenceDate.getTime() - this.borrowedAt.getTime();
    const diffDays = diffMs / (1000 * 60 * 60 * 24);
    return diffDays > Borrowing.MAX_BORROW_DAYS;
  }

  calculatePenaltyEndDate(returnDate: Date = new Date()): Date | null {
    if (!this.isOverdue(returnDate)) return null;

    const penaltyEnd = new Date(returnDate);
    penaltyEnd.setDate(penaltyEnd.getDate() + Borrowing.PENALTY_DAYS);
    return penaltyEnd;
  }
}
