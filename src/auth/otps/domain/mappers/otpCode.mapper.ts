import { OtpCode as Otp, Prisma } from '@prisma/client';
import { OtpCode } from '../entities/otp.entity';
export class OtpMapper {
  toEntity(otp: Otp): OtpCode {
    return new OtpCode(
      otp.id,
      otp.userId,
      otp.code,
      otp.expiresAt,
      otp.createdAt,
      otp.verified,
    );
  }

}
