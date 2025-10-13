import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, Length } from 'class-validator';

export class CreateArticleDto {

  @ApiProperty({example: 'Title', description: 'Article Title'})
  @IsString({message: 'Article title should be a string'})
  @Length(3, undefined,{message: 'Article title length should be at least 3 symbols'})
  title: string;

  @ApiProperty({example: 'Content', description: 'Article content'})
  @IsString({message: 'Article content should be a string'})
  @Length(13, undefined,{message: 'Article content length should be at least 13 symbols'})
  content: string;

  @ApiProperty({example: 'Image', description: 'Image address'})
  @IsOptional()
  @IsString({message: 'Image address should be a string'})
  image?: string;
}