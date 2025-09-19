import { Module } from '@nestjs/common';
import { OtpRepositoryName } from './domain/repositories/otpRepository.port';
import { PrismaService } from 'src/prisma/prisma.service';
import { OtpMapper } from './domain/mappers/otpCode.mapper';
import { OtpRepository } from './infrastructure/repository';
import { OtpCodeController } from './presentation/otp.controller';
import { VerifyOtpUseCase } from './application/usecases/verify-otp.usecase';
import { AuthService } from '../services/ahth.service';
import { UserRepositoryName } from '../user/domain/repositories/user.repository.port';
import { UserRepository } from '../user/infrastructure/user.repository';
import { AuthModule } from '../auth.module';
import { UserMapper } from '../user/domain/mappers/user.mappers';
// import { CreateUserUseCase } from './application/usecases/create-user.usecase';

@Module({
  imports: [AuthModule],
  controllers: [OtpCodeController],
  providers: [
    // CreateUserUseCase,
    VerifyOtpUseCase,
    OtpMapper,
    PrismaService,
    UserMapper,
    AuthService,
    {
      provide: OtpRepositoryName,
      useClass: OtpRepository,
    },
    {
      provide: UserRepositoryName,
      useClass: UserRepository,
    },
  ],
  exports: [OtpModule],
})
export class OtpModule {}
