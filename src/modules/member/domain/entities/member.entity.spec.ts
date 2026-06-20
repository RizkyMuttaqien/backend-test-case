import { Member } from './member.entity';

describe('Member Entity', () => {
  it('seharusnya isPenalized = false jika tidak ada penaltyEndDate', () => {
    const member = new Member('M-1', 'John Doe');
    expect(member.isPenalized()).toBe(false);
  });

  it('seharusnya isPenalized = true jika penaltyEndDate masih di masa depan', () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    const member = new Member('M-2', 'Jane Doe', futureDate);
    expect(member.isPenalized()).toBe(true);
  });

  it('seharusnya canBorrow = true jika tidak kena penalty dan buku yang dipinjam < 2', () => {
    const member = new Member('M-3', 'Bob', null, 1);
    expect(member.canBorrow()).toBe(true);
  });

  it('seharusnya canBorrow = false jika buku yang dipinjam >= 2', () => {
    const member = new Member('M-4', 'Alice', null, 2);
    expect(member.canBorrow()).toBe(false);
  });
});
