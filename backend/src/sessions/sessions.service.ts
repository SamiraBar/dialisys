import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DialysisSession } from '../database/entities/dialysis-session.entity';
import { PostSessionPrescription } from '../database/entities/post-session-prescription.entity';
import { HomeTreatment } from '../database/entities/home-treatment.entity';
import { CreateSessionDto } from './dto/create-session.dto';

@Injectable()
export class SessionsService {
  constructor(
    @InjectRepository(DialysisSession)
    private sessionRepo: Repository<DialysisSession>,
    @InjectRepository(PostSessionPrescription)
    private prescriptionRepo: Repository<PostSessionPrescription>,
    @InjectRepository(HomeTreatment)
    private treatmentRepo: Repository<HomeTreatment>,
  ) {}

  async create(dto: CreateSessionDto) {
    const session = this.sessionRepo.create({
      ...dto,
      postSessionPrescriptions: dto.postSessionPrescriptions || [],
      homeTreatments: dto.homeTreatments || [],
    });

    return await this.sessionRepo.save(session);
  }

  async findAll() {
    return await this.sessionRepo.find({
      relations: [
        'dialyzer',
        'concentrator',
        'needle',
        'needleType',
        'catheter',
        'catheterType',
        'postSessionPrescriptions',
        'postSessionPrescriptions.drug',
        'postSessionPrescriptions.intakeRoute',
        'postSessionPrescriptions.doseUnit',
        'homeTreatments',
        'homeTreatments.drug',
        'homeTreatments.intakeRoute',
        'homeTreatments.doseUnit',
        'homeTreatments.frequency',
      ],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const session = await this.sessionRepo.findOne({
      where: { id },
      relations: [
        'dialyzer',
        'concentrator',
        'needle',
        'needleType',
        'catheter',
        'catheterType',
        'postSessionPrescriptions',
        'postSessionPrescriptions.drug',
        'postSessionPrescriptions.intakeRoute',
        'postSessionPrescriptions.doseUnit',
        'homeTreatments',
        'homeTreatments.drug',
        'homeTreatments.intakeRoute',
        'homeTreatments.doseUnit',
        'homeTreatments.frequency',
      ],
    });

    if (!session) {
      throw new NotFoundException(`Session with id "${id}" not found`);
    }

    return session;
  }

  async update(id: string, dto: Partial<CreateSessionDto>) {
    await this.sessionRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.sessionRepo.delete(id);
    return { deleted: true };
  }
}
