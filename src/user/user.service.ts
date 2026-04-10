import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  createUser(name: string) {
    return {
      id: Date.now(),
      name,
    };
  }

  getUsers() {
    return [
      { id: 1, name: 'Aditya' },
      { id: 2, name: 'Kartik' },
    ];
  }
}
