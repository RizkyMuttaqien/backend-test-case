import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../database/prisma.service.js';
import { Book } from '../../domain/entities/book.entity.js';
import { IBookRepository } from '../../domain/interfaces/book.repository.interface.js';

@Injectable()
export class PrismaBookRepository implements IBookRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Book[]> {
    const books = await this.prisma.book.findMany({
      include: {
        borrowings: {
          where: { returnedAt: null },
        },
      },
    });

    return books.map(
      (book) =>
        new Book(
          book.code,
          book.title,
          book.author,
          book.stock,
          book.borrowings.length,
        ),
    );
  }

  async findByCode(code: string): Promise<Book | null> {
    const book = await this.prisma.book.findUnique({
      where: { code },
      include: {
        borrowings: {
          where: { returnedAt: null },
        },
      },
    });

    if (!book) return null;

    return new Book(
      book.code,
      book.title,
      book.author,
      book.stock,
      book.borrowings.length,
    );
  }
}
