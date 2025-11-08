import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import type { User } from './user.model';
import { CreateUserDto, UpdateUserDto } from './user.dto';

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: '1',
      name: 'Alejandro',
      email: 'alejo@example.com',
    },
    {
      id: '2',
      name: 'Yuliana',
      email: 'yuliana@example.com',
    },
    {
      id: '3',
      name: 'Andrea',
      email: 'andrea@example.com',
    },
    {
      id: '4',
      name: 'Juana',
      email: 'juana@example.com',
    },
  ];

  getAll(): User[] {
    return this.users;
  }

  getUserById(id: string) {
    const position = this.findId(id);

    const user = this.users[position];
    if (user.id === '1') {
      throw new ForbiddenException('You are not allowed to access this user');
    }

    return user;
  }

  create(user: CreateUserDto) {
    const maxId = this.users.reduce((max, user) => {
      const currentId = parseInt(user.id, 10);
      return currentId > max ? currentId : max;
    }, 0);

    const newId = maxId + 1;

    const newUser: User = {
      ...user,
      id: newId.toString(),
    };

    this.users.push(newUser);
    return newUser;
  }

  update(id: string, changes: UpdateUserDto) {
    const position = this.findId(id);
    const currentData = this.users[position];
    const updatedUser = {
      ...currentData,
      ...changes,
    };

    this.users[position] = updatedUser;
  }

  delete(id: string) {
    const position = this.findId(id);
    this.users.splice(position, 1);
    return { message: 'User deleted' };
  }

  private findId(id: string) {
    const position = this.users.findIndex((user) => user.id === id);

    if (position === -1) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return position;
  }
}
