import { ApiProperty } from '@nestjs/swagger';

export class BanUserDto {
  @ApiProperty({example: '1', description: 'User ID to ban'})
  userId: number;
  @ApiProperty({example: 'Violation of rules', description: 'Ban reason'})
  banReason: string;
}