import { ApiProperty } from '@nestjs/swagger';
import { ROLES } from '../roles.constants';
import { IsString, Length } from 'class-validator';

export class CreateRoleDto {

  @ApiProperty({example: ROLES.USER, description: 'User Role'})
  @IsString({message: 'Role name should be a string'})
  name: string;

  @ApiProperty({example: `${ROLES.USER} role`, description: 'Role Description'})
  @IsString({message: 'Role Description name should be a string'})
  @Length(3, undefined,{message: 'Role Description length should be at least 3 symbols'})
  description: string;
}