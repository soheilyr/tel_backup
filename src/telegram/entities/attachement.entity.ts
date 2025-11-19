import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Message } from './message.entity';

@Entity()
export class Attachment {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Message, (m) => m.attachments)
  message: Message;

  @Column({ nullable: true })
  filename: string;

  @Column()
  path: string;

  @Column({ nullable: true })
  mimeType: string;

  @Column({ nullable: true })
  size: number;
}
