import {
  BadRequestException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import {
  IOtpRepository,
  OtpRepositoryName,
} from '../../domain/repositories/otpRepository.port';
import {
  IUserRepository,
  UserRepositoryName,
} from 'src/auth/user/domain/repositories/user.repository.port';
import { AuthService } from 'src/auth/services/ahth.service';

@Injectable()
export class VerifyOtpUseCase {
  private readonly logger = new Logger(VerifyOtpUseCase.name);
  constructor(
    @Inject(OtpRepositoryName)
    private readonly otpRepo: IOtpRepository,
    @Inject(UserRepositoryName)
    private readonly userRepo: IUserRepository,
    private readonly authservice: AuthService,
  ) {}
  async execute(
    userId: string,
    code: string,
  ): Promise<{ verify: boolean; token: {} }> {
    try {
      const user = await this.userRepo.getId(userId);
      if (!user) {
        throw new NotFoundException(`User dont exist!`);
      }
      await this.otpRepo.verifyOtp(userId, code);
      const generateToken = await this.authservice.generateAccessToken({
        userId: user.getId(),
        Phone: user.getPhone().getValue(),
        role: user.getRole(),
      });
      return { verify: true, token: generateToken };
    } catch (error) {
      this.logger.error('Failled to verify OTP:', error.stack);
      throw new BadRequestException('Failled to verify otp');
    }
  }
}
