import { Module } from '@nestjs/common';
// import { CreateUserUseCase } from './application/usecases/create-user.usecase';
import { UserRepositoryName } from './domain/repositories/user.repository.port';
import { UserController } from './presentation/user.controller';
import { UserRepository } from './infrastructure/user.repository';
import { UserMapper } from './domain/mappers/user.mappers';
import { PrismaService } from 'src/prisma/prisma.service';
import { GetUserUseCase } from './application/usecases/get-user-byId.useCase';
import { FindAllUserUseCase } from './application/usecases/findAll-users.usecase';
import { ChangeSubscriptionUseCase } from './application/usecases/change-sub.usecase';

@Module({
  imports: [],
  controllers: [UserController],
  providers: [
    // CreateUserUseCase,
    GetUserUseCase,
    FindAllUserUseCase,
    ChangeSubscriptionUseCase,
    UserMapper,
    PrismaService,
    {
      provide: UserRepositoryName,
      useClass: UserRepository,
    },
  ],
  exports: [UserModule],
})
export class UserModule {}
