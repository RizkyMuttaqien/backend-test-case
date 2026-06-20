import {
  Controller,
  Post,
  Body,
  UsePipes,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { BorrowBookService } from './application/services/borrow-book.service.js';
import { ReturnBookService } from './application/services/return-book.service.js';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe.js';
import { BorrowBookSchema } from './application/dto/borrow-book.dto.js';
import type { BorrowBookDto } from './application/dto/borrow-book.dto.js';
import { ReturnBookSchema } from './application/dto/return-book.dto.js';
import type { ReturnBookDto } from './application/dto/return-book.dto.js';

@ApiTags('Borrowings')
@Controller('borrowings')
export class BorrowingController {
  constructor(
    private readonly borrowBookService: BorrowBookService,
    private readonly returnBookService: ReturnBookService,
  ) {}

  @Post('borrow')
  @ApiOperation({ summary: 'Meminjam buku' })
  @ApiResponse({ status: 201, description: 'Buku berhasil dipinjam' })
  @ApiResponse({
    status: 400,
    description: 'Gagal meminjam (penalty, stok habis, max 2 buku)',
  })
  @UsePipes(new ZodValidationPipe(BorrowBookSchema))
  @ApiBody({
    schema: {
      type: 'object',
      required: ['memberCode', 'bookCode'],
      properties: {
        memberCode: { type: 'string', example: 'M001' },
        bookCode: { type: 'string', example: 'JK-45' },
      },
    },
  })
  async borrowBook(@Body() dto: BorrowBookDto) {
    try {
      return await this.borrowBookService.execute(dto.memberCode, dto.bookCode);
    } catch (error) {
      throw new HttpException(
        { message: (error as Error).message },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Post('return')
  @ApiOperation({ summary: 'Mengembalikan buku' })
  @ApiResponse({ status: 201, description: 'Buku berhasil dikembalikan' })
  @ApiResponse({ status: 400, description: 'Buku bukan pinjaman member ini' })
  @UsePipes(new ZodValidationPipe(ReturnBookSchema))
  @ApiBody({
    schema: {
      type: 'object',
      required: ['memberCode', 'bookCode'],
      properties: {
        memberCode: { type: 'string', example: 'M001' },
        bookCode: { type: 'string', example: 'JK-45' },
      },
    },
  })
  async returnBook(@Body() dto: ReturnBookDto) {
    try {
      return await this.returnBookService.execute(dto.memberCode, dto.bookCode);
    } catch (error) {
      throw new HttpException(
        { message: (error as Error).message },
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
