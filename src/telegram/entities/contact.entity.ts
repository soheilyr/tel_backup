import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './user.entity';

@Entity()
export class Contact {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, (u) => u.contacts)
    owner: User;

    @ManyToOne(() => User)
    contact: User;
}
