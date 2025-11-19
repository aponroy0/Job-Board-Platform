import { IsString, IsEmail, Matches, MinLength , IsDefined, IsNotEmpty } from 'class-validator';


export class CreateAgencyDto {
  @IsDefined({message : 'Name is required'})
  @IsString()
  @Matches(/^[a-zA-Z0-9 ]+$/, { message: 'Name must not contain special characters' })
  name: string;

  @IsEmail({}, { message: 'Invalid email address' })
   //@Matches(/^[A-Za-z0-9._%+-]+@aiub\.edu$/, {
    //message: 'Email must be an AIUB email (e.g., user@aiub.edu)',
  //})
  email: string;

  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  @Matches(/(?=.*[a-z])/, { message: 'Password must contain at least one lowercase letter' })
  password: string;

  @IsString()
  @Matches(/^01\d+$/, { message: 'Phone number must start with 01' })
  phone: string;

  @IsNotEmpty({message : 'Description is required'})
  @IsString()
  description?: string;
  agencyRepo: any;
  
  create(dto: CreateAgencyDto) {
  const agency = this.agencyRepo.create(dto);
  return this.agencyRepo.save(agency);
}

  @IsString()
country?: string; 
  
}