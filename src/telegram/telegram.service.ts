import { Injectable, OnModuleInit } from '@nestjs/common';
import { CreateTelegramDto } from './dto/create-telegram.dto';
import { UpdateTelegramDto } from './dto/update-telegram.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Chat, ChatType } from './entities/chat.entity';
import { Message } from './entities/message.entity';
import { Attachment } from './entities/attachement.entity';
import { Repository } from 'typeorm';
import fs from 'fs'
import path from 'path';
import { TelegramClient } from 'telegram';
import { StringSession } from 'telegram/sessions';
import { NewMessage } from 'telegram/events';

@Injectable()
export class TelegramService implements OnModuleInit {
  private client: TelegramClient;

  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
    @InjectRepository(Chat) private chatsRepo: Repository<Chat>,
    @InjectRepository(Message) private messagesRepo: Repository<Message>,
    @InjectRepository(Attachment)
    private attachmentsRepo: Repository<Attachment>,
  ) { }

  async onModuleInit() {
    await this.initClient();
  }

  async initClient() {
    const session = new StringSession(process.env.TG_SESSION ?? '');
    this.client = new TelegramClient(
      session,
      Number(process.env.TG_API_ID),
      process.env.TG_API_HASH as string,
      { connectionRetries: 5 },
    );

    await this.client.connect();

    this.client.addEventHandler((event) => this.handleNewMessage(event), new NewMessage({}));
  }

  async handleNewMessage(event: any) {
    const msg = event.message;

    const sender = await msg.getSender();
    const chat = await msg.getChat();

    const user = await this.usersRepo.save({
      telegramId: String(sender.id),
      username: sender.username,
      firstName: sender.firstName,
      lastName: sender.lastName,
      isBot: sender.bot,
    });

    const chatEntity = await this.chatsRepo.save({
      telegramId: String(chat.id),
      type: chat.bot ? ChatType.BOT :
        chat.megagroup ? ChatType.GROUP :
          chat.broadcast ? ChatType.CHANNEL : ChatType.PRIVATE,
      title: chat.title,
      username: chat.username,
    });

    const savedMsg = await this.messagesRepo.save({
      telegramMsgId: String(msg.id),
      sender: user,
      chat: chatEntity,
      text: msg.message,
      raw: msg,
      date: new Date(msg.date * 1000),
    });

    if (msg.media) {
      await this.downloadAttachment(msg, savedMsg);
    }
  }

  async downloadAttachment(msg: any, savedMsg: Message) {
    const buffer = await this.client.downloadMedia(msg.media);
    const dir = path.join(process.cwd(), 'storage', 'attachments');

    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    const filename = `${savedMsg.id}_${Date.now()}`;
    const filepath = path.join(dir, filename);
    if (buffer) {
      fs.writeFileSync(filepath, buffer);
    }

    await this.attachmentsRepo.save({
      message: savedMsg,
      path: filepath,
      filename,
    });
  }


  create(createTelegramDto: CreateTelegramDto) {
    return 'This action adds a new telegram';
  }

  findAll() {
    return `This action returns all telegram`;
  }

  findOne(id: number) {
    return `This action returns a #${id} telegram`;
  }

  update(id: number, updateTelegramDto: UpdateTelegramDto) {
    return `This action updates a #${id} telegram`;
  }

  remove(id: number) {
    return `This action removes a #${id} telegram`;
  }
}
