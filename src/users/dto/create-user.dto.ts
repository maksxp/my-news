import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, Length } from 'class-validator';

export class CreateUserDto {

  @ApiProperty({example: 'email@mail.com', description: 'User Email'})
  @IsString({message: 'Email should be a string'})
  @IsEmail({}, {message: 'Invalid email'})
  readonly email: string;

  @ApiProperty({example: '12345678', description: 'User Password'})
  @IsString({message: 'Password should be a string'})
  @Length(6, 16, {message: 'Password length should be from 6 to 16 symbols'})
  readonly password: string;
}