import { Injectable } from '@nestjs/common';
import { IUserRepository } from '../domain/repositories/user.repository.port';
import { PrismaService } from 'src/prisma/prisma.service';
import { UserMapper } from '../domain/mappers/user.mappers';
import { CreateUserDto } from '../application/dtos/create-user.dto';
import { User } from '../domain/entities/user.entity';
import { Subscription } from '../domain/enums/subscription.enum';
@Injectable()
export class UserRepository implements IUserRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: UserMapper,
  ) {}
  async create(createDto: CreateUserDto): Promise<User> {
    const dataToPersistence = this.mapper.toPersistence(createDto);
    const newUser = await this.prisma.user.create({
      data: dataToPersistence,
    });
    return this.mapper.toEntity(newUser);
  }
  async getId(id: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });
    return user ? this.mapper.toEntity(user) : null;
  }
  async findAll(): Promise<User[]> {
    const users = await this.prisma.user.findMany();
    const userMap = users.map((user) => this.mapper.toEntity(user));
    return userMap;
  }
  async changeSub(userId: string): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        subscription: Subscription.PRO,
      },
    });
  }
  async findByPhone(phone: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: { Phone: phone },
    });
    return user ? this.mapper.toEntity(user) : null;
  }
}
