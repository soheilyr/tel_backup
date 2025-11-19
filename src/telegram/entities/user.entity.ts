import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Message } from './message.entity';
import { Contact } from './contact.entity';

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    telegramId: string;

    @Column({ nullable: true })
    username: string;

    @Column({ nullable: true })
    firstName: string;

    @Column({ nullable: true })
    lastName: string;

    @Column({ default: false })
    isBot: boolean;

    @OneToMany(() => Message, (m) => m.sender)
    messages: Message[];

    @OneToMany(() => Contact, (c) => c.owner)
    contacts: Contact[];
}
