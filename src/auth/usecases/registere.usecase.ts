import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  Logger,
} from '@nestjs/common';
import {
  IUserRepository,
  UserRepositoryName,
} from '../user/domain/repositories/user.repository.port';
import { CreateUserDto } from '../user/application/dtos/create-user.dto';
import { AuthService } from '../services/ahth.service';
import { Phone } from '../user/domain/value-objects/phone.vo';
import { Email } from '../user/domain/value-objects/email.vo';
@Injectable()
export class RegisterUseCase {
  private readonly logger = new Logger(RegisterUseCase.name);
  constructor(
    @Inject(UserRepositoryName)
    private readonly userRepo: IUserRepository,
    private readonly authservice: AuthService,
  ) {}
  async execute(dto: CreateUserDto) {
    try {
      const phone = Phone.create(dto.Phone);
      const email = Email.create(dto.email);
      const existingUser = await this.userRepo.findByPhone(dto.Phone);
      if (existingUser) {
        this.logger.error(`that phone number already exist!`);
        throw new ConflictException(`Number phone already exist!`);
      }
      const hashPassword = await this.authservice.hashPassword(dto.password);
      let newUser;
      try {
        newUser = await this.userRepo.create({
          ...dto,
          password: hashPassword,
          Phone: phone.getValue(),
          email: email.getValue(),
        });
      } catch (error) {
        console.error('une erreur lors de la creation de user:', error.message);
      }
      const token = await this.authservice.generateAccessToken({
        userId: newUser.getId(),
        Phone: newUser.Phone.getValue(),
        role: newUser.Role,
      });
      return {
        message: 'User created successfuly',
        token: token,
      };
    } catch (error) {
      this.logger.error('Failled to created user', error);
      throw new BadRequestException('Failled to create user', {
        cause: error,
        description: error.message,
      });
    }
  }
}
