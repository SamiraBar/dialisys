import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseDictionary } from './base-dictionary.entity';
import { CatheterType } from './catheter-type.entity';

@Entity('catheters')
export class Catheter extends BaseDictionary {
  @Column({ type: 'uuid', nullable: true })
  typeId: string;

  @ManyToOne(() => CatheterType, { nullable: true })
  @JoinColumn({ name: 'typeId' })
  type: CatheterType;
}
