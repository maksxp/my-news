import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class AddRoleToUserDto {
  @ApiProperty({example: 'ADMIN', description: 'Role To Add'})
  @IsString({message: 'Role Name should be a string'})
  roleName: string;
  @ApiProperty({example: '1', description: 'User ID to add role'})
  @IsNumber({}, {message: 'User ID should be a number'})
  userId: number;
}