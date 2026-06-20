import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { ConfigModule } from '@nestjs/config';
import { BookModule } from './modules/book/book.module';
import { MemberModule } from './modules/member/member.module';
import { BorrowingModule } from './modules/borrowing/borrowing.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    BookModule,
    MemberModule,
    BorrowingModule,
  ],
})
export class AppModule {}
