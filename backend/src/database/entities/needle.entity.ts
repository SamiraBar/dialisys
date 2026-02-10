import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseDictionary } from './base-dictionary.entity';
import { NeedleType } from './needle-type.entity';

@Entity('needles')
export class Needle extends BaseDictionary {
  @Column({ type: 'varchar', length: 50 })
  category: string; // 'venous' | 'arterial'

  @Column({ type: 'uuid', nullable: true })
  typeId: string;

  @ManyToOne(() => NeedleType, { nullable: true })
  @JoinColumn({ name: 'typeId' })
  type: NeedleType;
}
