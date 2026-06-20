import { Module } from '@nestjs/common';
import { BookController } from './book.controller';
import { CheckBooksService } from './application/services/check-books.service.js';
import { PrismaBookRepository } from './infrastructure/repositories/prisma-book.repository.js';
import { BOOK_REPOSITORY } from './domain/interfaces/book.repository.interface.js';

@Module({
  controllers: [BookController],
  providers: [
    CheckBooksService,
    {
      provide: BOOK_REPOSITORY,
      useClass: PrismaBookRepository,
    },
  ],
  exports: [BOOK_REPOSITORY],
})
export class BookModule {}
