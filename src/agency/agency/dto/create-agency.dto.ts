import{IsString,IsEmail,IsOptional } from 'class-validator';
export class CreateAgencyDto {
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  description?: string;
}
