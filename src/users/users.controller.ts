import { Body, Controller, Delete, Get, Param, Patch, Post, Put, UseGuards, UsePipes } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './users.model';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { RequiredRoles } from '../auth/roles-auth.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { Role } from '../roles/roles.model';
import { AddRoleToUserDto } from './dto/add-role-to-user.dto';
import { BanUserDto } from './dto/ban-user.dto';
import { ValidationPipe } from '../pipes/validation.pipe';
import { ROLES } from '../roles/roles.constants';

@ApiTags('Users')
@Controller('users')
export class UsersController {

  constructor(private readonly usersService: UsersService) {
  }

  @ApiOperation({summary: 'User Creation'})
  @ApiResponse({status: 200, type: User})
  @Post()
  createUser(@Body() dto: CreateUserDto): Promise<User>{
    return this.usersService.createUser(dto);
  }

  @ApiOperation({summary: 'Getting All Users'})
  @ApiResponse({status: 200, type: [User]})
  @RequiredRoles(ROLES.ADMIN)
  @UseGuards(RolesGuard)
  @Get()
  getAllUsers(): Promise<User[]>{
    return this.usersService.getAllUsers();
  }

  @ApiOperation({summary: 'Deleting User'})
  @ApiResponse({status: 200, type: User})
  @Delete('/:id')
  deleteUserById(@Param('id') id: number): Promise<User | null>{
    return this.usersService.removeUserById(id);
  }

  @ApiOperation({summary: 'Adding Role To User'})
  @ApiResponse({status: 200, type: [Role]})
  @RequiredRoles(ROLES.ADMIN)
  @UseGuards(RolesGuard)
  @UsePipes(ValidationPipe)
  @Patch()
  addRoleToUser(@Body() dto: AddRoleToUserDto): Promise<Role[]>{
    return this.usersService.addRoleToUser(dto);
  }

  @ApiOperation({summary: 'Baning User'})
  @ApiResponse({status: 200, type: User})
  @RequiredRoles(ROLES.ADMIN)
  @UseGuards(RolesGuard)
  @Put()
  banUser(@Body() dto: BanUserDto): Promise<User | null>{
    return this.usersService.banUser(dto);
  }

}