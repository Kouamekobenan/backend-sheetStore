import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { Payload } from 'src/common/types/types';

@Injectable()
export class AuthService {
  private readonly saltRounds = parseInt(process.env.BCRYPT_SALT || '10', 10);
  private readonly jwtExpiresIn = process.env.JWT_EXPIRES_IN || '1h';

  constructor(private readonly jwtService: JwtService) {}

  async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, this.saltRounds);
  }

  async comparePassword(
    password: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }

  async generateAccessToken(payload: Payload) {
    return {
      access_token: this.jwtService.sign(
        {
          sub: payload.userId,
          phone: payload.Phone,
          role: payload.role,
        },
        { expiresIn: this.jwtExpiresIn },
      ),
    };
  }
}
