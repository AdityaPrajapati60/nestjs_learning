import { Controller, Get, Post, Body } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  createUser(@Body('name') name: string) {
    return this.userService.createUser(name);
  }
  @Get()
  getUsers() {
    return this.userService.getUsers();
  }
}
