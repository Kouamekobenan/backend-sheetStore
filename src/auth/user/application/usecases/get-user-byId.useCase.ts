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
} from '../../domain/repositories/user.repository.port';
import { User } from '../../domain/entities/user.entity';

@Injectable()
export class GetUserUseCase {
  private readonly logger = new Logger(GetUserUseCase.name);

  constructor(
    @Inject(UserRepositoryName)
    private readonly userRepo: IUserRepository,
  ) {}

  async execute(id: string): Promise<User> {
    try {
      if (!id) {
        this.logger.warn(`Invalid user ID provided: ${id}`);
        throw new BadRequestException(`Invalid user ID provided`);
      }

      const user = await this.userRepo.getId(id);
      if (!user) {
        this.logger.warn(`User with ID:${id} not found`);
        throw new NotFoundException(`User with ID:${id} not found`);
      }
      return user;
    } catch (error) {
      if (
        error instanceof BadRequestException ||
        error instanceof NotFoundException
      ) {
        throw error; // on relance les erreurs connues
      }
      this.logger.error(
        `Unexpected error retrieving user: ${error.message}`,
        error.stack,
      );
      throw new BadRequestException('Failed to retrieve user');
    }
  }
}
