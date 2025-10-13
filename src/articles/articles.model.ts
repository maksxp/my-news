import { BelongsTo, BelongsToMany, Column, DataType, ForeignKey, HasMany, Model, Table } from 'sequelize-typescript';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../users/users.model';
import { Comment } from '../comments/comments.model';

interface ArticleCreateAttr {
  title: string;
  content: string;
  image?: string;
}

@Table({tableName: 'articles'})
export class Article extends Model<Article, ArticleCreateAttr> {

  @ApiProperty({example: 'Title', description: 'Article title'})
  @Column({type: DataType.STRING, allowNull: false})
  title: string;

  @ApiProperty({example: 'text', description: 'Article text'})
  @Column({type: DataType.STRING, allowNull: false})
  content: string;

  @ApiProperty({example: 'Image', description: 'Image description'})
  @Column({type: DataType.STRING, allowNull: true})
  image: string;

  @ApiProperty({example: false, description: 'Ban status'})
  @Column({type: DataType.BOOLEAN, defaultValue: false})
  isBanned: boolean;

  @ApiProperty({example: 'bad content', description: 'Ban reason'})
  @Column({type: DataType.STRING, allowNull: true})
  banReason: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER })
  userId: number;

  @BelongsTo(() => User)
  user: User;

  @HasMany(() => Comment)
  comments: Comment[];
}

