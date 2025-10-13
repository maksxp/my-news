import { Body, Controller, Delete, Get, Param, Post, UsePipes } from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { Role } from './roles.model';
import { ValidationPipe } from '../pipes/validation.pipe';

@Controller('roles')
export class RolesController {

  constructor(private roleService: RolesService) {
  }

  @Post()
  @UsePipes(ValidationPipe)
  createRole(@Body() dto: CreateRoleDto): Promise<Role> {
    return this.roleService.createRole(dto);
  }

  @Get('/:name')
  getRoleByName(@Param('name') name: string): Promise<Role | null> {
    return this.roleService.getRoleByName(name);
  }

  @Get()
  getAllRoles(): Promise<Role[]> {
    return this.roleService.getAllRoles();
  }

  @Delete('/:name')
  removeRoleByName(@Param('name') name: string): Promise<Role | null> {
    return this.roleService.removeRoleByName(name);
  }
}
