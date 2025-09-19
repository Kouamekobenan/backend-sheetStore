import {
  BadRequestException,
  Inject,
  Injectable,
  Logger,
} from '@nestjs/common';
import {
  IUserRepository,
  UserRepositoryName,
} from '../../domain/repositories/user.repository.port';

@Injectable()
export class ChangeSubscriptionUseCase {
  private readonly logger = new Logger(ChangeSubscriptionUseCase.name);
  constructor(
    @Inject(UserRepositoryName)
    private readonly userRepo: IUserRepository,
  ) {}
  async execute(userId: string): Promise<void> {
    try {
      await this.userRepo.changeSub(userId);
    } catch (error) {
      this.logger.error('Failled to change subscription');
      throw new BadRequestException('Failled to change subscription');
    }
  }
}
