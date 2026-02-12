import { BadRequestException, Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { WalletService } from './wallet.service';
import { JwtAuthGuard } from '../auth/auth.guard';
import { User } from 'src/utils/decorator/user.decorator';

@Controller('wallet')
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @UseGuards(JwtAuthGuard)
  @Post('topup')
  topup(@User() user, @Body('amount') amount: number) {
    if (amount <= 0) throw new BadRequestException();
    return this.walletService.topup(user.userId, amount);
  }

  @UseGuards(JwtAuthGuard)
  @Get('balance')
  getBalance(@User() user) {
    return this.walletService.getWallet(user.userId);
  }
}
