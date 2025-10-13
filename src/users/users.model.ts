import { BelongsToMany, Column, DataType, HasMany, Model, Table } from 'sequelize-typescript';
import { ApiProperty } from '@nestjs/swagger';
import { UserRoles } from '../roles/user-roles.models';
import { Role } from '../roles/roles.model';
import { Comment } from '../comments/comments.model';
import { Article } from '../articles/articles.model';

interface UserCreateAttr {
  email: string;
  password: string;
}

@Table({tableName: 'users'})
export class User extends Model<User, UserCreateAttr> {

  @ApiProperty({example: 'email@mail.com', description: 'User Email'})
  @Column({type: DataType.STRING, unique: true, allowNull: false})
  email: string;

  @ApiProperty({example: '12345678', description: 'User Password'})
  @Column({type: DataType.STRING, allowNull: false})
  password: string;

  @ApiProperty({example: false, description: 'Ban status'})
  @Column({type: DataType.BOOLEAN, defaultValue: false})
  isBanned: boolean;

  @ApiProperty({example: 'bad behaviour', description: 'Ban reason'})
  @Column({type: DataType.STRING, allowNull: true})
  banReason: string;

  @BelongsToMany(() => Role, () => UserRoles)
  roles: Role[];

  @HasMany(() => Comment)
  comments: Comment[];

  @HasMany(() => Article)
  articles: Article[];
}

