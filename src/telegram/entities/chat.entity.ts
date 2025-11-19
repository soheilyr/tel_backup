import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Message } from './message.entity';

export enum ChatType {
    PRIVATE = 'PRIVATE',
    GROUP = 'GROUP',
    CHANNEL = 'CHANNEL',
    BOT = 'BOT',
}

@Entity()
export class Chat {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    telegramId: string;

    @Column({ type: 'enum', enum: ChatType })
    type: ChatType;

    @Column({ nullable: true })
    title: string;

    @Column({ nullable: true })
    username: string;

    @OneToMany(() => Message, (m) => m.chat)
    messages: Message[];
}
