import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './auth/user/user.module';
import { AuthModule } from './auth/auth.module';
import { OtpModule } from './auth/otps/otp.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    UserModule,
    AuthModule,
    OtpModule,
  ],
  controllers: [], // 👈 plus de AppController
  providers: [], // 👈 plus de AppService
})
export class AppModule {}
