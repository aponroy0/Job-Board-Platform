import { IsString, IsOptional, Matches, MinLength, MaxLength } from 'class-validator';

export class UpdateAgencyDto {
  @IsOptional()
  @IsString()
  @Matches(/^[a-zA-Z0-9 ]+$/, { message: 'Name must not contain special characters' })
  name?: string;

  @IsOptional()
  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  @Matches(/(?=.*[a-z])/, { message: 'Password must contain at least one lowercase letter' })
  password?: string;

  @IsOptional()
  @IsString()
  @Matches(/^01\d+$/, { message: 'Phone number must start with 01' })
  phone?: string;

  @IsOptional()
  @IsString()
  description?: string;

   @IsOptional()
  @IsString()
  @MaxLength(30)
  country?: string;
}
