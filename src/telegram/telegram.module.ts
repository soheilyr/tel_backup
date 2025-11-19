import { Module } from '@nestjs/common';
import { TelegramService } from './telegram.service';
import { TelegramController } from './telegram.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Attachment } from './entities/attachement.entity';
import { Chat } from './entities/chat.entity';
import { Backup } from './entities/backup.entity';
import { Contact } from './entities/contact.entity';
import { Message } from './entities/message.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Attachment, Chat, Backup, Contact, Message])],
  controllers: [TelegramController],
  providers: [TelegramService],
})
export class TelegramModule { }
