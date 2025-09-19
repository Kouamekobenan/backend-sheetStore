import {
  BadRequestException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import {
  IUserRepository,
  UserRepositoryName,
} from '../user/domain/repositories/user.repository.port';
import { User } from '../user/domain/entities/user.entity';

@Injectable()
export class AuthMeUserUseCase {
  private readonly logger = new Logger(AuthMeUserUseCase.name);
  constructor(
    @Inject(UserRepositoryName)
    private readonly userRepo: IUserRepository,
  ) {}
  async execute(userId: string): Promise<User> {
    try {
      const user = await this.userRepo.getId(userId);
      if (!user) {
        throw new NotFoundException(`User not found`);
      }
      return user;
    } catch (error) {
        this.logger.error(`Failled to retrieve user `)
      throw new BadRequestException(`Failled to retrieve user`, {
        cause: error,
        description: error.message,
      });
    }
  }
}
