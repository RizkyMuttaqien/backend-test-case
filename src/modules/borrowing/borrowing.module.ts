import { Module } from '@nestjs/common';
import { BorrowingController } from './borrowing.controller.js';
import { BorrowBookService } from './application/services/borrow-book.service.js';
import { ReturnBookService } from './application/services/return-book.service.js';
import { BORROWING_REPOSITORY } from './domain/interfaces/borrowing.repository.interface.js';
import { PrismaBorrowingRepository } from './infrastructure/repositories/prisma-borrowing.repository.js';
import { BookModule } from '../book/book.module.js';
import { MemberModule } from '../member/member.module.js';

@Module({
  imports: [BookModule, MemberModule],
  controllers: [BorrowingController],
  providers: [
    BorrowBookService,
    ReturnBookService,
    {
      provide: BORROWING_REPOSITORY,
      useClass: PrismaBorrowingRepository,
    },
  ],
})
export class BorrowingModule {}
