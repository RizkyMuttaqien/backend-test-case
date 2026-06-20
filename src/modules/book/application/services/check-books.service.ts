import { Inject, Injectable } from '@nestjs/common';
import { BOOK_REPOSITORY } from '../../domain/interfaces/book.repository.interface.js';
import type { IBookRepository } from '../../domain/interfaces/book.repository.interface.js';

@Injectable()
export class CheckBooksService {
  constructor(
    @Inject(BOOK_REPOSITORY)
    private readonly bookRepo: IBookRepository,
  ) {}

  async execute() {
    const books = await this.bookRepo.findAll();

    return books.map((book) => ({
      code: book.code,
      title: book.title,
      author: book.author,
      stock: book.stock,
      borrowedCount: book.borrowedCount,
      availableStock: book.availableStock,
    }));
  }
}
