import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { AuthController } from './controllers/auth.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtStrategy } from './strategies/jwt.strategie';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './services/ahth.service';
import { RegisterUseCase } from './usecases/registere.usecase';
import { UserRepository } from './user/infrastructure/user.repository';
import { UserRepositoryName } from './user/domain/repositories/user.repository.port';
import { UserMapper } from './user/domain/mappers/user.mappers';
import { LoginUserUseCase } from './usecases/login.usecase';
import { AuthMeUserUseCase } from './usecases/auth.me.usecase';
import { OtpRepositoryName } from './otps/domain/repositories/otpRepository.port';
import { OtpRepository } from './otps/infrastructure/repository';
import { OtpMapper } from './otps/domain/mappers/otpCode.mapper';
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1d' },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    // services
    AuthService,
    // use cases
    RegisterUseCase,
    LoginUserUseCase,
    AuthMeUserUseCase,
    PrismaService,
    OtpMapper,
    {
      provide: UserRepositoryName,
      useClass: UserRepository,
    },
    {
      provide: OtpRepositoryName,
      useClass: OtpRepository,
    },
    // mapper
    UserMapper,
    // guards
    JwtStrategy,
    JwtAuthGuard,
  ],
  exports: [AuthService, JwtAuthGuard, JwtModule, AuthModule],
})
export class AuthModule {}
