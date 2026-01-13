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

  async create(createUserDto: CreateUserDto): Promise<User | undefined | void> {
    const passw = await bcrypt.hash(createUserDto.password, 10);
    const user = {
      username: createUserDto.username,
      email: createUserDto.email,
      password: passw,
      role: createUserDto.role,
    };
    return this.userModel.create(user);
  }

  findAll(): Promise<User[]> {
    return this.userModel.findAll();
  }

  async findOne(id: string | number): Promise<User | undefined | any> {
    return this.userModel.findOne({
      where: { id },
    });
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    this.userModel.update(updateUserDto, { where: { id } });
    const user = this.userModel.findOne({ where: { id } });
    return user;
  }

  async remove(id: number) {
    const user = await User.findOne({ where: { id } });
    if (user) {
      await user.destroy();
      console.log('User deleted successfully.');
    } else {
      console.log('User not found.');
    }
  }
}
