import { OtpCode } from '../entities/otp.entity';
export const OtpRepositoryName = 'IOtpRepository';
export interface IOtpRepository {
  createOtp(userId: string): Promise<OtpCode>;
  verifyOtp(
    userId: string,
    code: string,
  ): Promise<{ verify: boolean; token: string }>;
}
