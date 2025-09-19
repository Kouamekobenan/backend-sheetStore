import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  MinLength,
  Matches,
} from 'class-validator';
import { Subscription } from '../../domain/enums/subscription.enum';
export class UpdateUserDto {
  @ApiPropertyOptional({
    example: 'user@example.com',
    description: 'Nouvelle adresse email (optionnelle)',
  })
  @IsOptional()
  @IsEmail({}, { message: 'Email invalide' })
  email?: string;

  @ApiPropertyOptional({
    example: 'NewPass123!',
    description: 'Nouveau mot de passe (min 8 caractères, optionnel)',
  })
  @IsOptional()
  @IsString()
  @MinLength(6, {
    message: 'Le mot de passe doit contenir au moins 6 caractères',
  })
  password?: string;

  @ApiPropertyOptional({
    example: 'John Updated',
    description: 'Nom complet mis à jour (optionnel)',
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({
    example: '+2250701234567',
    description: 'Numéro de téléphone au format international (optionnel)',
  })
  @IsOptional()
  @IsString()
  @Matches(/^\+?[0-9]{8,15}$/, {
    message:
      'Numéro de téléphone invalide (doit contenir entre 8 et 15 chiffres, optionnellement avec +)',
  })
  Phone?: string;

  @ApiPropertyOptional({
    enum: Subscription,
    example: Subscription.PRO,
    description: 'Nouveau type d’abonnement (optionnel)',
  })
  @IsOptional()
  @IsEnum(Subscription, { message: 'Subscription invalide' })
  subscription?: Subscription;
}
