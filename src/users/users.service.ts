import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Role } from 'src/auth/role.enum';


export type User = any;
@Injectable()
export class UsersService {
    private readonly users = [
    {
      userId: 1,
      username: 'john',
      password: 'changeme',
      role: Role.User
    },
    {
      userId: 2,
      username: 'maria',
      password: 'guess',
      role: Role.Admin
    },
  ];
  
  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  findAll() {
    return `This action returns all users`;
  }

   async findOne(username: string | number): Promise<User | undefined> {
    return this.users.find(user => user.username === username);
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
