import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
@Module({
  imports :[JwtModule.register({
    global: true,
    secret: 'your-secret-key',
    signOptions:{expiresIn: '3h'}
  })],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
