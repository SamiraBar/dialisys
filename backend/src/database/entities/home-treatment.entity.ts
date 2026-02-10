import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { DialysisSession } from './dialysis-session.entity';
import { Drug } from './drug.entity';
import { IntakeRoute } from './intake-route.entity';
import { DoseUnit } from './dose-unit.entity';
import { Frequency } from './frequency.entity';

@Entity('home_treatments')
export class HomeTreatment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  sessionId: string;

  @ManyToOne(() => DialysisSession, (session) => session.homeTreatments)
  @JoinColumn({ name: 'sessionId' })
  session: DialysisSession;

  @Column({ type: 'uuid' })
  drugId: string;

  @ManyToOne(() => Drug)
  @JoinColumn({ name: 'drugId' })
  drug: Drug;

  @Column({ type: 'uuid' })
  intakeRouteId: string;

  @ManyToOne(() => IntakeRoute)
  @JoinColumn({ name: 'intakeRouteId' })
  intakeRoute: IntakeRoute;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  dosage: number;

  @Column({ type: 'uuid' })
  doseUnitId: string;

  @ManyToOne(() => DoseUnit)
  @JoinColumn({ name: 'doseUnitId' })
  doseUnit: DoseUnit;

  @Column({ type: 'uuid' })
  frequencyId: string;

  @ManyToOne(() => Frequency)
  @JoinColumn({ name: 'frequencyId' })
  frequency: Frequency;

  @Column({ type: 'date' })
  startDate: Date;

  @Column({ type: 'date' })
  endDate: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}