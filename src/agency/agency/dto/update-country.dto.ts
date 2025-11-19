import { IsString, MaxLength } from 'class-validator';

export class UpdateCountryDto {
  @IsString()
  @MaxLength(30)
  country: string;
}
