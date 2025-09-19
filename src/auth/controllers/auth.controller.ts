import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
  Req,
} from '@nestjs/common';

import { Public } from 'src/common/decorators/public.decorator';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { RegisterUseCase } from '../usecases/registere.usecase';
import { CreateUserDto } from '../user/application/dtos/create-user.dto';
import { LoginUserUseCase } from '../usecases/login.usecase';
import { LoginDto } from '../user/application/dtos/login-user.dto';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { RolesGuard } from '../guards/role.guard';
import { AuthMeUserUseCase } from '../usecases/auth.me.usecase';
ApiTags('Authentification');
@ApiBearerAuth('access-token')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly registerUseCase: RegisterUseCase,
    private readonly loginUserUseCase: LoginUserUseCase,
    private readonly authMeUserUseCase:AuthMeUserUseCase
  ) {}

  @Public()
  @Post('register')
  @ApiOperation({ summary: 'Créer un utilisateur' })
  @ApiResponse({
    status: 200,
    description: 'Utilisateur est crée, retourne un token',
  })
  @ApiResponse({ status: 401, description: 'Identifiants invalides' })
  @ApiBody({ type: CreateUserDto }) // Permet de documenter le body attendu
  async register(@Body() userData: CreateUserDto) {
    return this.registerUseCase.execute(userData);
  }

  @Public()
  @Post('login')
  @ApiOperation({ summary: "Connexion d'un utilisateur" })
  @ApiResponse({
    status: 200,
    description: 'Connexion réussie, retourne un token',
  })
  @ApiResponse({ status: 401, description: 'Identifiants invalides' })
  @ApiBody({ type: LoginDto }) // Permet de documenter le body attendu
  async login(@Body() loginDto: LoginDto) {
    return await this.loginUserUseCase.execute(
      loginDto.Phone,
      loginDto.password,
    );
  }
  @Get('me')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get full current user' })
  @ApiResponse({ status: 200, description: 'User info from database' })
  async me(@Req() query: any) {
    return await this.authMeUserUseCase.execute(query.user.userId);
  }
}
