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
  
  create(createMessageDto: CreateMessageDto) {
    return  this.MessageNodul.create();
  }

  findAll() {
    return this.MessageNodul.findAll();
  }

  findOne(id: number) {
    return `This action returns a #${id} message`;
  }

  update(id: number, updateMessageDto: UpdateMessageDto) {
    return `This action updates a #${id} message`;
  }

  remove(id: number) {
    return `This action removes a #${id} message`;
  }
}
