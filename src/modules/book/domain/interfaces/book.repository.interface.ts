import { Book } from '../entities/book.entity.js';

export const BOOK_REPOSITORY = Symbol('BOOK_REPOSITORY');

export interface IBookRepository {
  findAll(): Promise<Book[]>;
  findByCode(code: string): Promise<Book | null>;
}
