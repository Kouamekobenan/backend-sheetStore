import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsString,
  MinLength,
  Matches,
} from 'class-validator';
import { Subscription } from '../../domain/enums/subscription.enum';
import { Role } from '../../domain/enums/user.role';

export class CreateUserDto {
  @ApiProperty({
    example: 'user@example.com',
    description: 'Adresse email unique de l’utilisateur',
  })
  @IsEmail({}, { message: 'Email invalide' })
  email: string;

  @ApiProperty({
    example: 'StrongPass123!',
    description: 'Mot de passe de l’utilisateur (min 8 caractères)',
  })
  @IsString()
  @MinLength(8, {
    message: 'Le mot de passe doit contenir au moins 8 caractères',
  })
  password: string;

  @ApiProperty({
    example: 'John Doe',
    description: 'Nom complet de l’utilisateur',
  })
  @IsString()
  @IsNotEmpty({ message: 'Le nom est obligatoire' })
  name: string;
  @ApiProperty({
    example: '+2250701234567',
    description: 'Numéro de téléphone au format international (8-15 chiffres)',
  })
  @IsString()
  @Matches(/^\+?[0-9]{8,15}$/, {
    message:
      'Numéro de téléphone invalide (doit contenir entre 8 et 15 chiffres, optionnellement avec +)',
  })
  Phone: string;

  @ApiProperty({
    enum: Subscription,
    example: Subscription.FREE,
    description: 'Type d’abonnement de l’utilisateur',
  })
  @IsEnum(Subscription, { message:'Subscription invalide' })
  subscription: Subscription;

  @ApiProperty({
  
    enum: Role,
    example: Role.USER,
    description: 'Le rôle d\'un utilisateur donné! ',
  })
  @IsEnum(Role, { message: 'rôle invalide' })
  role:Role.USER;
}
