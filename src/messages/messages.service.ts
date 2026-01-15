import { Injectable } from '@nestjs/common';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';
import { InjectModel } from '@nestjs/sequelize';
import { MessageTable } from './entities/message.model';

@Injectable()
export class MessagesService {
  constructor(
    @InjectModel(MessageTable)
    private readonly MessageNodul: typeof MessageTable,
  ) {}

  create(createMessageDto: CreateMessageDto): Promise< any | undefined | void> {
    return this.MessageNodul.create();
  }

  findAll() {
    return this.MessageNodul.findAll();
  }

  findOne(id: number) {
    return this.MessageNodul.findOne({
      where: { id },
    });
  }

  update(id: number, updateMessageDto: UpdateMessageDto) {
    this.MessageNodul.update(updateMessageDto, { where: { id } });
    const user = this.MessageNodul.findOne({ where: { id } });
    return user;
  }

  async remove(id: number) {
        const user = await this.MessageNodul.findOne({ where: { id } });
    if (user) {
      await user.destroy();
      console.log('User deleted successfully.');
    } else {
      console.log('User not found.');
    }
  }
}
