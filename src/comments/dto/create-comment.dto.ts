import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';

export class CreateCommentDto {

  @ApiProperty({example: 'Content', description: 'Comment content'})
  @IsString({message: 'Comment content should be a string'})
  @Length(13, undefined,{message: 'Comment content length should be at least 13 symbols'})
  content: string;
}