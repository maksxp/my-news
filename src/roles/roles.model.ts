import { BelongsToMany, Column, DataType, Model, Table } from 'sequelize-typescript';
import { ApiProperty } from '@nestjs/swagger';
import { UserRoles } from './user-roles.models';
import { User } from '../users/users.model';
import { ROLES } from './roles.constants';

interface RoleCreateAttr {
  name: string;
  description: string;
}

@Table({tableName: 'roles', updatedAt: false, createdAt: false})
export class Role extends Model<Role, RoleCreateAttr> {

  @ApiProperty({example: ROLES.USER, description: 'User Role'})
  @Column({type: DataType.STRING, unique: true, allowNull: false})
  name: string;

  @ApiProperty({example: `${ROLES.USER} role`, description: 'Role Description'})
  @Column({type: DataType.STRING, allowNull: false})
  description: string;

  @BelongsToMany(() => User, () => UserRoles)
  users: User[];
}