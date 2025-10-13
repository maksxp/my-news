import { Injectable } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Role } from './roles.model';
import { User } from '../users/users.model';

@Injectable()
export class RolesService {

  constructor(
    @InjectModel(Role)
    private roleModel: typeof Role,
  ) {}

  async createRole(dto: CreateRoleDto): Promise<Role> {
    return await this.roleModel.create(dto);
  }

  async getRoleByName(name: string): Promise<Role | null> {
    return this.roleModel.findOne({
      where: {
        name,
      },
    });
  }

  async getAllRoles(): Promise<Role[]> {
    return this.roleModel.findAll();
  }

  async removeRoleByName(name: string): Promise<Role | null> {
    const role = await this.getRoleByName(name);
    role && await role.destroy();
    return role;
  }
}
