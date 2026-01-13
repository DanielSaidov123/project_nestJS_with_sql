import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Role } from 'src/auth/role.enum';
import * as bcrypt from 'bcrypt';

export type User = any;
@Injectable()
export class UsersService {
  private users = [
    {
      userId: 1,
      username: 'john',
      password: 'changeme',
      role: Role.User,
    },
    {
      userId: 2,
      username: 'maria',
      password: 'guess',
      role: Role.Admin,
    },
  ];

  async create(createUserDto: CreateUserDto) {
    if (createUserDto.role === Role.User) {
      const user = {
        userId: createUserDto.userId,
        username: createUserDto.username,
        password:  await bcrypt.hash(createUserDto.password,  10),
        role: Role.User,
      };
      this.users.push(user)
    }
    if (createUserDto.role === Role.Admin) {
      const user = {
        userId: createUserDto.userId,
        username: createUserDto.username,
        password: await bcrypt.hash(createUserDto.password,  10),
        role: Role.Admin,
      };
      this.users.push(user)
    }
    return this.users;
  }

  findAll() {
    return this.users;
  }

  async findOne(username: string | number): Promise<User | undefined> {
    console.log(this.users.find((user) => user.username === username) )
    return this.users.find((user) => user.username === username);
  }

  update(id: number, updateUserDto: UpdateUserDto) {
     const user= this.users.find((u)=>u.userId == id)
     if (!user) {
      return "Erorrr"
     }
     if (updateUserDto.username) {
      user.username=updateUserDto.username
     }
     if (updateUserDto.password) {
      user.password=updateUserDto.password
     }
     if (updateUserDto.role) {
      user.role=updateUserDto.role
     }
     return user
  }

  remove(id: number) {
    const usersID= this.users.findIndex((u)=>u.userId == id)
    if (usersID=== -1) {
      return "Error"
    }
    this.users.splice(usersID,1)
    return this.users
  }
}
