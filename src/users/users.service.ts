import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Role } from 'src/auth/role.enum';
import * as bcrypt from 'bcrypt';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './users.model';


@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User)
    private readonly userModel: typeof User,
  ) {}

  async create(createUserDto:  CreateUserDto): Promise<User|undefined|void> {
    const passw =await bcrypt.hash(createUserDto.password, 10)
    const user = {
      username: createUserDto.username,
      email: createUserDto.email,
      password : passw,
      role: createUserDto.role,
    }
    return this.userModel.create(user);
    
  }

  findAll() :  Promise<User[]> {
     return this.userModel.findAll()
  }

  async findOne(username: string | number) {
    const AllUsers = this.userModel.findAll()
    
    return AllUsers
  }

  // update(id: number, updateUserDto: UpdateUserDto) {
  //   const user = this.users.find((u) => u.userId == id);
  //   if (!user) {
  //     return 'Erorrr';
  //   }
  //   if (updateUserDto.username) {
  //     user.username = updateUserDto.username;
  //   }
  //   if (updateUserDto.password) {
  //     user.password = updateUserDto.password;
  //   }
  //   if (updateUserDto.role) {
  //     user.role = updateUserDto.role;
  //   }
  //   return user;
  // }

  // remove(id: number) {
  //   const usersID = this.users.findIndex((u) => u.userId == id);
  //   if (usersID === -1) {
  //     return 'Error';
  //   }
  //   this.users.splice(usersID, 1);
  //   return this.users;
  // }
}
