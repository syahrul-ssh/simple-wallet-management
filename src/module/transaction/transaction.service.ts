import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Transaction } from 'src/entities/transaction.entity';
import { Wallet } from 'src/entities/wallet.entity';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class TransactionService {
  constructor(
    @InjectRepository(Transaction) private readonly transactionsRepo: Repository<Transaction>,
    private readonly dataSource: DataSource,
  ) {}

  async transfer(senderId: number, receiverId: number, amount: number) {
    if (senderId === receiverId) throw new BadRequestException('Cannot transfer to yourself');

    if (amount <= 0) throw new BadRequestException('Invalid amount');

    return this.dataSource.transaction(async manager => {
      const senderWallet = await manager.findOne(Wallet, {
        where: { user: { id: senderId } },
        relations: ['user'],
        lock: { mode: 'pessimistic_write' },
      });

      const recipientWallet = await manager.findOne(Wallet, {
        where: { user: { id: receiverId } },
        relations: ['user'],
        lock: { mode: 'pessimistic_write' },
      });

      if (!senderWallet || !recipientWallet) throw new NotFoundException();

      if (senderWallet.balance < amount) {
        manager.save(Transaction, {
          senderId,
          receiverId,  
          amount,
          status: 'FAILED',
        });
        throw new BadRequestException('Insufficient balance');
      }

      senderWallet.balance = parseInt(senderWallet.balance as any) - amount;
      recipientWallet.balance = parseInt(recipientWallet.balance as any) + amount;

      await manager.save([senderWallet, recipientWallet]);

      return manager.save(Transaction, {
        senderId,
        receiverId,
        amount,
        status: 'SUCCESS',
      });
    });
  }

  async getHistory(userId: number) {
    const transactions = await this.transactionsRepo.find({
      where: [
        { senderId: userId },
        { receiverId: userId }
      ],
      relations: ['sender', 'receiver'],
      order: {
        id: 'DESC',
      },
    });

    return transactions.map(transaction => ({
      id: transaction.id,
      amount: transaction.amount,
      timestamp: transaction.createdAt,
      status: transaction.status,
      sender: {
        id: transaction.sender.id,
        name: transaction.sender.name,
        email: transaction.sender.email,
      },
      receiver: {
        id: transaction.receiver.id,
        name: transaction.receiver.name,
        email: transaction.receiver.email,
      },
    }));
  }
}
