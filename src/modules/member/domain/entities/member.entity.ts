export class Member {
  constructor(
    public readonly code: string,
    public readonly name: string,
    public readonly penaltyEndDate: Date | null = null,
    public readonly borrowedBooksCount: number = 0,
  ) {}

  isPenalized(): boolean {
    if (!this.penaltyEndDate) return false;
    return new Date() < this.penaltyEndDate;
  }

  canBorrow(): boolean {
    return !this.isPenalized() && this.borrowedBooksCount < 2;
  }
}
