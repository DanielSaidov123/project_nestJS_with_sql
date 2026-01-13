import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './users.model';
import { promises } from 'dns';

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

  async findOne(id: string | number ,password :string): Promise<User | undefined | any > {
    
    const user  = await this.userModel.findOne({
      where: { id },
    });
    if (!user) {
      return 'user is not defind. '
    }
    const isMatch = await  bcrypt.compare(password, user.password);
    return isMatch
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    this.userModel.update(updateUserDto, { where: { id } });
    const user = this.userModel.findOne({ where: { id } });
    return user;
  }

  async remove(id: number) {
    const user = await this.userModel.findOne({ where: { id } });
    if (user) {
      await user.destroy();
      console.log('User deleted successfully.');
    } else {
      console.log('User not found.');
    }
  }
}
