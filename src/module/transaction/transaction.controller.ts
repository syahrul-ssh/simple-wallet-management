import { BadRequestException, Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { TransactionService } from './transaction.service';
import { JwtAuthGuard } from '../auth/auth.guard';
import { User } from 'src/utils/decorator/user.decorator';
import { TransactionDto } from './dto/transaction.dto';

@Controller('transaction')
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  @UseGuards(JwtAuthGuard)
  @Post('transfer')
  transfer(@User() user, @Body() body: TransactionDto) {
    return this.transactionService.transfer(user.userId, body.receiverId, body.amount);
  }

  @UseGuards(JwtAuthGuard)
  @Get('history')
  history(@User() user) {
    return this.transactionService.getHistory(user.userId);
  } 
}
