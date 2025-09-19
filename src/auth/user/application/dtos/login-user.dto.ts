import { ApiProperty } from '@nestjs/swagger';
import { IsString, Matches } from 'class-validator';

export class LoginDto {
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
    example: 'password123',
    description: "Le mot de passe de l'utilisateur",
  })
  password: string;
}
