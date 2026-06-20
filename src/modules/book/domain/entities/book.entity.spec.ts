import { Book } from './book.entity';

describe('Book Entity', () => {
  it('seharusnya mengembalikan availableStock dengan benar', () => {
    const book = new Book('B-1', 'Test Book', 'Author', 5, 2);
    expect(book.availableStock).toBe(3);
  });

  it('seharusnya mengembalikan isAvailable = true jika stok masih ada', () => {
    const book = new Book('B-2', 'Test Book 2', 'Author 2', 1, 0);
    expect(book.isAvailable()).toBe(true);
  });

  it('seharusnya mengembalikan isAvailable = false jika stok habis', () => {
    const book = new Book('B-3', 'Test Book 3', 'Author 3', 1, 1);
    expect(book.isAvailable()).toBe(false);
  });
});
