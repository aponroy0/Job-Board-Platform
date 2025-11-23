import { IsString, IsEmail, MinLength, Matches } from 'class-validator';

export class CreateAgencyDto {
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  @Matches(/^01\d+$/, { message: 'Phone must start with 01' })
  phone: string;

  @IsString()
  @MinLength(10)
  description: string;
}
