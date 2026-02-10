import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DictionariesController } from './dictionaries.controller';
import { DictionariesService } from './dictionaries.service';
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

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Dialyzer,
      Concentrator,
      Needle,
      NeedleType,
      Catheter,
      CatheterType,
      Drug,
      DoseUnit,
      IntakeRoute,
      Frequency,
    ]),
  ],
  controllers: [DictionariesController],
  providers: [DictionariesService],
  exports: [DictionariesService],
})
export class DictionariesModule {}
