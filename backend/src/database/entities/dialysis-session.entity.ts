import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Dialyzer } from './dialyzer.entity';
import { Concentrator } from './concentrator.entity';
import { Needle } from './needle.entity';
import { NeedleType } from './needle-type.entity';
import { Catheter } from './catheter.entity';
import { CatheterType } from './catheter-type.entity';
import { PostSessionPrescription } from './post-session-prescription.entity';
import { HomeTreatment } from './home-treatment.entity';

@Entity('dialysis_sessions')
export class DialysisSession {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'int' })
  sessionNumber: number;

  @Column({ type: 'varchar', length: 10 })
  program: string; // 'HD' | 'HDF' | 'UF'

  @Column({ type: 'uuid', nullable: true })
  dialyzerId: string;

  @ManyToOne(() => Dialyzer)
  @JoinColumn({ name: 'dialyzerId' })
  dialyzer: Dialyzer;

  @Column({ type: 'uuid', nullable: true })
  concentratorId: string;

  @ManyToOne(() => Concentrator)
  @JoinColumn({ name: 'concentratorId' })
  concentrator: Concentrator;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  concentratorVolume: number;

  @Column({ type: 'varchar', length: 20, nullable: true })
  injectionType: string;

  @Column({ type: 'uuid', nullable: true })
  needleId: string;

  @ManyToOne(() => Needle, { nullable: true })
  @JoinColumn({ name: 'needleId' })
  needle: Needle;

  @Column({ type: 'uuid', nullable: true })
  needleTypeId: string;

  @ManyToOne(() => NeedleType, { nullable: true })
  @JoinColumn({ name: 'needleTypeId' })
  needleType: NeedleType;

  @Column({ type: 'uuid', nullable: true })
  catheterId: string;

  @ManyToOne(() => Catheter, { nullable: true })
  @JoinColumn({ name: 'catheterId' })
  catheter: Catheter;

  @Column({ type: 'uuid', nullable: true })
  catheterTypeId: string;

  @ManyToOne(() => CatheterType, { nullable: true })
  @JoinColumn({ name: 'catheterTypeId' })
  catheterType: CatheterType;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  bicarbonateValue: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  bicarbonateUnit: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  dryWeight: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  anticoagulation: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  anticoagulationVolume: number;

  @OneToMany(
    () => PostSessionPrescription,
    (prescription) => prescription.session,
    { cascade: true },
  )
  postSessionPrescriptions: PostSessionPrescription[];

  @OneToMany(() => HomeTreatment, (treatment) => treatment.session, {
    cascade: true,
  })
  homeTreatments: HomeTreatment[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
