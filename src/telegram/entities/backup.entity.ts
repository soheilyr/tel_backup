import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Backup {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    type: string;

    @Column({ type: 'jsonb', nullable: true })
    filter: any;

    @Column()
    path: string;

    @Column()
    createdAt: Date;
}
