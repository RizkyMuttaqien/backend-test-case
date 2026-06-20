import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CheckMembersService } from './application/services/check-members.service.js';

@ApiTags('Members')
@Controller('members')
export class MemberController {
  constructor(private readonly checkMembersService: CheckMembersService) {}

  @Get()
  @ApiOperation({
    summary: 'Melihat semua member',
    description:
      'Menampilkan daftar semua member beserta jumlah buku yang sedang dipinjam oleh masing-masing member.',
  })
  @ApiResponse({ status: 200, description: 'Berhasil mengambil daftar member' })
  async getMembers() {
    return await this.checkMembersService.execute();
  }
}
