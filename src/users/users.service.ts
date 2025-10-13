import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './users.model';
import { CreateUserDto } from './dto/create-user.dto';
import { RolesService } from '../roles/roles.service';
import { ROLES } from '../roles/roles.constants';
import { Role } from '../roles/roles.model';
import { AddRoleToUserDto } from './dto/add-role-to-user.dto';
import { BanUserDto } from './dto/ban-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User)
    private readonly userModel: typeof User,
    private readonly rolesService: RolesService
  ) {}

  private async setRoleToUser(user: User, roleName: string = ROLES.USER) {
    const role = await this.rolesService.getRoleByName(roleName);
    if (!role) return;
    await user.$set('roles', [role.id]);
    return role;
  }

  async createUser(dto: CreateUserDto): Promise<User> {
    const user = await this.userModel.create(dto);
    const role = await this.setRoleToUser(user, 'USER');
    if (role) {
      user.roles = [role];
    }
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return this.userModel.findAll({ include: { all: true }});
  }

  async getUserById(id: number): Promise<User | null> {
    return await this.userModel.findOne({
      where: {
        id,
      },
      include: { all: true }
    });
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return await this.userModel.findOne({
      where: {
        email,
      },
      include: { all: true }
    });
  }

  async removeUserById(id: number): Promise<User | null> {
    const user = await this.getUserById(id);
    user && await user.destroy();
    return user;
  }

  async addRoleToUser(dto: AddRoleToUserDto): Promise<Role[]> {
    const user = await this.userModel.findByPk(dto.userId);
    const role = await this.rolesService.getRoleByName(dto.roleName);
    if (role && user) {
      await user.$add('role', role.id);
      await user.reload({ include: { all: true } });
      return user.roles;
    }
    throw new HttpException('User or Role are not found', HttpStatus.NOT_FOUND);
  }

  async banUser(dto: BanUserDto): Promise<User | null> {
    const user = await this.userModel.findByPk(dto.userId);
    if (!user) {
      throw new HttpException('User Not Found', HttpStatus.NOT_FOUND);
    }
    await this.userModel.update(
      { isBanned: true, banReason: dto.banReason },
      { where: { id: dto.userId }, returning: true }
    );

    return await this.userModel.findByPk(dto.userId);
  }
}
