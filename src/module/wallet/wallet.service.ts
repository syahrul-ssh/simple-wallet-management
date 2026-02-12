import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Wallet } from 'src/entities/wallet.entity';
import { Repository } from 'typeorm';

@Injectable()
export class WalletService {
  constructor(
    @InjectRepository(Wallet) private readonly walletsRepo: Repository<Wallet>,
  ) {}

  async topup(userId: number, amount: number) {
    const wallet = await this.walletsRepo.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });

    if (!wallet) {
      const newWallet = this.walletsRepo.create({
        user: { id: userId },
        balance: amount,
        currency: 'IDR',
      });
      await this.walletsRepo.save(newWallet);
      return { balance: newWallet.balance };
    }

    wallet.balance += amount;
    await this.walletsRepo.save(wallet);
    return { balance: wallet.balance };
  }

  async getWallet(userId: number) {
    const wallet = await this.walletsRepo.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });
    if (!wallet) {
      throw new NotFoundException();
    }
    return { balance: wallet.balance };
  }
}
