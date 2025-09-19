import { Inject, Injectable, Logger } from '@nestjs/common';
import {
  IUserRepository,
  UserRepositoryName,
} from '../../domain/repositories/user.repository.port';
import { User } from '../../domain/entities/user.entity';

@Injectable()
export class FindAllUserUseCase {
  constructor(
    @Inject(UserRepositoryName)
    private readonly userRepo: IUserRepository,
  ) {}
  async execute(): Promise<User[]> {
    return await this.userRepo.findAll();
  }
}
