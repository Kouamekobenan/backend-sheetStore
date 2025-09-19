import { BadRequestException, Injectable } from '@nestjs/common';
import { IOtpRepository } from '../domain/repositories/otpRepository.port';
import { OtpCode } from '../domain/entities/otp.entity';
import { OtpMapper } from '../domain/mappers/otpCode.mapper';
import { PrismaService } from 'src/prisma/prisma.service';
@Injectable()
export class OtpRepository implements IOtpRepository {
  constructor(
    private readonly mapper: OtpMapper,
    private readonly prisma: PrismaService,
  ) {}
  async createOtp(userId: string): Promise<OtpCode> {
    const code = Math.floor(100000 + Math.random() * 900000).toString(); // 6 chiffres
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes
    const createOtp = await this.prisma.otpCode.create({
      data: {
        user: { connect: { id: userId } },
        code,
        expiresAt,
      },
    });
    return this.mapper.toEntity(createOtp);
  }
  async verifyOtp(
    userId: string,
    code: string,
  ): Promise<{ verify: boolean; token: string }> {
    try {
      const otp = await this.prisma.otpCode.findFirst({
        where: { userId, code, verified: false },
        orderBy: { createdAt: 'desc' },
      });
      if (!otp) throw new Error('Code invalide');
      if (otp.expiresAt < new Date()) throw new Error('Code expiré');
      await this.prisma.otpCode.update({
        where: { id: otp.id },
        data: { verified: true },
      });
      return { verify: true, token: '' };
    } catch (error) {
      throw new BadRequestException('Failled to validate token!');
    }
  }
}
