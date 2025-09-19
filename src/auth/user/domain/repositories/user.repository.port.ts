import { CreateUserDto } from '../../application/dtos/create-user.dto';
import { User } from '../entities/user.entity';

export const UserRepositoryName = 'IUserRepository';
export interface IUserRepository {
  create(createDto: CreateUserDto): Promise<User>;
  getId(id: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  changeSub(userId: string): Promise<void>;
  findByPhone(phone:string):Promise<User | null>
}
