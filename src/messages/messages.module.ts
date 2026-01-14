import { Module } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { MessagesController } from './messages.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { MessageTable } from './entities/message.model';

@Module({
  imports: [SequelizeModule.forFeature([MessageTable])],
  controllers: [MessagesController],
  providers: [MessagesService],
})
export class MessagesModule {}
