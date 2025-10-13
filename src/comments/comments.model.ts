import { BelongsTo, Column, DataType, ForeignKey, Model, Table } from 'sequelize-typescript';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../users/users.model';
import { Article } from '../articles/articles.model';

interface CommentCreateAttr {
  content: string;
}

@Table({tableName: 'comments'})
export class Comment extends Model<Comment, CommentCreateAttr> {

  @ApiProperty({example: 'some text', description: 'User\'s  comment'})
  @Column({type: DataType.STRING, allowNull: false})
  content: string;

  @ApiProperty({example: false, description: 'Ban status'})
  @Column({type: DataType.BOOLEAN, defaultValue: false})
  isBanned: boolean;

  @ApiProperty({example: 'bad comment', description: 'Ban reason'})
  @Column({type: DataType.STRING, allowNull: true})
  banReason: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER })
  userId: number;

  @BelongsTo(() => User)
  user: User;

  @ForeignKey(() => Article)
  @Column({ type: DataType.INTEGER })
  articleId: number;

  @BelongsTo(() => Article)
  article: Article;
}

