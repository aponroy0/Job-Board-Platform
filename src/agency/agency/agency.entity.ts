


 import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('agency')
export class AgencyEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  password: string;
}
