import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Dialyzer } from '../database/entities/dialyzer.entity';
import { Concentrator } from '../database/entities/concentrator.entity';
import { Needle } from '../database/entities/needle.entity';
import { NeedleType } from '../database/entities/needle-type.entity';
import { Catheter } from '../database/entities/catheter.entity';
import { CatheterType } from '../database/entities/catheter-type.entity';
import { Drug } from '../database/entities/drug.entity';
import { DoseUnit } from '../database/entities/dose-unit.entity';
import { IntakeRoute } from '../database/entities/intake-route.entity';
import { Frequency } from '../database/entities/frequency.entity';
import { CreateDictionaryDto } from './dto/create-dictionary.dto';

@Injectable()
export class DictionariesService {
  private repositories: Map<string, Repository<any>>;

  constructor(
    @InjectRepository(Dialyzer)
    private dialyzerRepo: Repository<Dialyzer>,
    @InjectRepository(Concentrator)
    private concentratorRepo: Repository<Concentrator>,
    @InjectRepository(Needle)
    private needleRepo: Repository<Needle>,
    @InjectRepository(NeedleType)
    private needleTypeRepo: Repository<NeedleType>,
    @InjectRepository(Catheter)
    private catheterRepo: Repository<Catheter>,
    @InjectRepository(CatheterType)
    private catheterTypeRepo: Repository<CatheterType>,
    @InjectRepository(Drug)
    private drugRepo: Repository<Drug>,
    @InjectRepository(DoseUnit)
    private doseUnitRepo: Repository<DoseUnit>,
    @InjectRepository(IntakeRoute)
    private intakeRouteRepo: Repository<IntakeRoute>,
    @InjectRepository(Frequency)
    private frequencyRepo: Repository<Frequency>,
  ) {
    this.repositories = new Map([
      ['dialyzers', this.dialyzerRepo],
      ['concentrators', this.concentratorRepo],
      ['needles', this.needleRepo],
      ['needle-types', this.needleTypeRepo],
      ['catheters', this.catheterRepo],
      ['catheter-types', this.catheterTypeRepo],
      ['drugs', this.drugRepo],
      ['dose-units', this.doseUnitRepo],
      ['intake-routes', this.intakeRouteRepo],
      ['frequencies', this.frequencyRepo],
    ]);
  }

  private getRepository(dictionaryName: string): Repository<any> {
    const repo = this.repositories.get(dictionaryName);
    if (!repo) {
      throw new NotFoundException(
        `Dictionary "${dictionaryName}" not found`,
      );
    }
    return repo;
  }

  async findAll(dictionaryName: string, query?: string) {
    const repo = this.getRepository(dictionaryName);
    const where = query
      ? { name: ILike(`%${query}%`), isActive: true }
      : { isActive: true };

    const items = await repo.find({
      where,
      order: { name: 'ASC' },
      relations: dictionaryName === 'needles' ? ['type'] : 
                 dictionaryName === 'catheters' ? ['type'] : [],
    });

    return items;
  }

  async findOne(dictionaryName: string, id: string) {
    const repo = this.getRepository(dictionaryName);
    const item = await repo.findOne({
      where: { id },
      relations: dictionaryName === 'needles' ? ['type'] : 
                 dictionaryName === 'catheters' ? ['type'] : [],
    });

    if (!item) {
      throw new NotFoundException(`Item with id "${id}" not found`);
    }

    return item;
  }

  async create(dictionaryName: string, dto: CreateDictionaryDto) {
    const repo = this.getRepository(dictionaryName);
    const item = repo.create(dto);
    return await repo.save(item);
  }

  async update(dictionaryName: string, id: string, dto: Partial<CreateDictionaryDto>) {
    const repo = this.getRepository(dictionaryName);
    await repo.update(id, dto);
    return this.findOne(dictionaryName, id);
  }

  async remove(dictionaryName: string, id: string) {
    const repo = this.getRepository(dictionaryName);
    await repo.update(id, { isActive: false });
    return { deleted: true };
  }
}
