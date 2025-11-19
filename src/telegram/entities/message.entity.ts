import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
} from 'typeorm';
import { User } from './user.entity';
import { Chat } from './chat.entity';
import { Attachment } from './attachement.entity';

@Entity()
export class Message {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    telegramMsgId: string;

    @ManyToOne(() => Chat, (c) => c.messages)
    chat: Chat;

    @ManyToOne(() => User, (u) => u.messages, { nullable: true })
    sender: User;

    @Column({ type: 'text', nullable: true })
    text: string;

    @Column({ type: 'jsonb' })
    raw: any;

    @Column()
    date: Date;

    @OneToMany(() => Attachment, (a) => a.message)
    attachments: Attachment[];
}
