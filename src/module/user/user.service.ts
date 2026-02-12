import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
  ) {}

  async getProfile(userId: number) {
    const user = await this.usersRepo.findOneBy({ id: userId });

    if (!user) throw new NotFoundException('User not found');

    const { password, ...profile } = user;
    return profile;
  }
}
