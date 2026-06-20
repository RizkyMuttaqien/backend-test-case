import { Controller, Get } from '@nestjs/common';
import { CheckBooksService } from './application/services/check-books.service';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('book')
export class BookController {
  constructor(private readonly checkBooksService: CheckBooksService) {}

  @Get()
  @ApiOperation({
    summary: 'Melihat semua buku',
    description:
      'Menampilkan semua daftar buku beserta jumlah stok yang tersedia (belum dipinjam).',
  })
  @ApiResponse({ status: 200, description: 'Berhasil mengambil daftar buku' })
  async getBooks() {
    return await this.checkBooksService.execute();
  }
}
