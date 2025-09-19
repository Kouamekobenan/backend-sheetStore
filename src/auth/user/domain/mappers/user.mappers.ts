import { User } from '../entities/user.entity';
import { Prisma, User as PrismaModel } from '@prisma/client';

import { Email } from '../value-objects/email.vo';
import { Phone } from '../value-objects/phone.vo';
import { Subscription } from '../enums/subscription.enum';
import { CreateUserDto } from '../../application/dtos/create-user.dto';
import { UpdateUserDto } from '../../application/dtos/update-user.dto';
import { Role } from '../enums/user.role';
export class UserMapper {
  toEntity(model: PrismaModel): User {
    return new User(
      model.id,
      Email.create(model.email),
      model.password,
      model.name,
      Phone.create(model.Phone),
      model.subscription as Subscription,
      model.role as Role,
      model.createdAt,
      model.updatedAt,
    );
  }
  toPersistence(entity: CreateUserDto): any{
    return {
      email: entity.email,
      password: entity.password,
      name: entity.name,
      Phone: entity.Phone,
      subscription: entity.subscription,
      role:entity.role,
    };
  }
  toUpdate(update: UpdateUserDto): Prisma.UserUpdateInput {
    const UserUpdateData: Prisma.UserUpdateInput = {};
    if (update.email !== undefined) {
      UserUpdateData.email = update.email;
    }
    if (update.password !== undefined) {
      UserUpdateData.password = update.password;
    }
    if (update.name !== undefined) {
      UserUpdateData.name = update.name;
    }
    if (update.Phone !== undefined) {
      UserUpdateData.Phone = update.Phone;
    }
    if (update.subscription !== undefined) {
      UserUpdateData.subscription = update.subscription;
    }
    return UserUpdateData;
  }
}
