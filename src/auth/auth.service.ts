import { HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcryptjs from 'bcryptjs'
import { User } from '../users/users.model';

@Injectable()
export class AuthService {

  constructor(
    private userService: UsersService,
    private jwtService: JwtService
  ) {
  }

  async login(dto: CreateUserDto) {
    const user = await this.validateUser(dto);
    const token = this.getToken(user);

    return { token };
  }

  async register(dto: CreateUserDto): Promise<{token: string}> {
    const existedUser = await this.userService.getUserByEmail(dto.email);
    if (existedUser) {
      throw new HttpException('User with such email already exists', HttpStatus.BAD_REQUEST);
    }

    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(dto.password, salt);
    const newUser = await this.userService.createUser({ ...dto, password: hashedPassword });
    const token = this.getToken(newUser);

    return { token };
  }

  private getToken(user: User): string {
    const payload = {email: user.dataValues.email, roles: user.roles};
    return this.jwtService.sign(payload);
  }

  private async validateUser(dto: CreateUserDto): Promise<User> {
    const user = await this.userService.getUserByEmail(dto.email);
    if (!user) {
      throw new UnauthorizedException({message: 'User with such email does not exist'})
    }
    const isPasswordCorrect = await bcryptjs.compare(dto.password, user.dataValues.password)
    if (!isPasswordCorrect) {
      throw new UnauthorizedException({message: 'Password is invalid'})
    }

    await user.reload({ include: { all: true } });

    return user;
  }
}
