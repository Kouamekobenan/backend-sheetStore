import { Injectable, Inject } from '@nestjs/common';
import {
  IUserRepository,
  UserRepositoryName,
} from '../user/domain/repositories/user.repository.port';
import { AuthService } from '../services/ahth.service';
import { User } from '../user/domain/entities/user.entity';
import {
  IOtpRepository,
  OtpRepositoryName,
} from '../otps/domain/repositories/otpRepository.port';
import { OtpCode } from '../otps/domain/entities/otp.entity';
@Injectable()
export class LoginUserUseCase {
  constructor(
    @Inject(UserRepositoryName)
    private readonly userRepo: IUserRepository,
    private readonly authservice: AuthService,
    @Inject(OtpRepositoryName)
    private readonly otpRepo: IOtpRepository,
  ) {}
  async execute(
    phone: string,
    password: string,
  ): Promise<{ user: User; code: OtpCode }> {
    const isUser = await this.userRepo.findByPhone(phone);
    if (!isUser) {
      throw new Error(`ce numero:${phone} est incorrect`);
    }
    const isComparePassword = await this.authservice.comparePassword(
      password,
      isUser.Password,
    );
    if (!isComparePassword) {
      throw new Error(`ce password:${password} est incorrect`);
    }
    const codeOtp = await this.otpRepo.createOtp(isUser.getId());
    return { user: isUser, code: codeOtp };
  }
}
