import { Borrowing } from './borrowing.entity';

describe('Borrowing Entity', () => {
  it('seharusnya isActive = true jika belum dikembalikan', () => {
    const borrowing = new Borrowing(1, 'M-1', 'B-1', new Date());
    expect(borrowing.isActive()).toBe(true);
  });

  it('seharusnya mengidentifikasi overdue jika melebihi batas waktu', () => {
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 4);
    const borrowing = new Borrowing(1, 'M-1', 'B-1', pastDate);
    expect(borrowing.isOverdue(new Date())).toBe(true);
  });

  it('seharusnya menghitung penaltyEndDate jika terlambat', () => {
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 4);
    const borrowing = new Borrowing(1, 'M-1', 'B-1', pastDate);

    const returnDate = new Date();
    const penaltyEnd = borrowing.calculatePenaltyEndDate(returnDate);

    expect(penaltyEnd).not.toBeNull();
    const expectedEnd = new Date(returnDate);
    expectedEnd.setDate(expectedEnd.getDate() + 2);
    expect(penaltyEnd?.toDateString()).toBe(expectedEnd.toDateString());
  });
});
