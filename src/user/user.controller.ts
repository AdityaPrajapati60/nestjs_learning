// src/user/user.controller
import { Controller, Get, Post, Body } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  createUser(@Body('name') name: string, @Body('email') email: string) {
    return this.userService.createUser(name, email);
  }
  @Get()
  getUsers() {
    return this.userService.getUsers();
  }
}
