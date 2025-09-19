import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { VerifyOtpUseCase } from '../application/usecases/verify-otp.usecase';
import { OtpVerifyDto } from '../application/dtos/verify-otpCode';

@Controller('otp')
@ApiTags('NOTIFICATION OTP')
export class OtpCodeController {
  constructor(
    // private readonly createOtpUseCase: CreateOtpUseCase,
    private readonly verifyOtpUseCase: VerifyOtpUseCase,
  ) {}

  @Post('verify')
  @ApiOperation({ summary: 'Vérifie un code OTP pour un numéro de téléphone' })
  @ApiResponse({
    status: 200,
    description: 'OTP validé avec succès',
    schema: { example: { message: 'OTP validé 🎉' } },
  })
  @ApiResponse({ status: 400, description: 'OTP invalide ou expiré' })
  async verify(@Body() dto: OtpVerifyDto) {
    return await this.verifyOtpUseCase.execute(dto.userId, dto.code);
  }
}
