import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SessionsController } from './sessions.controller';
import { SessionsService } from './sessions.service';
import { DialysisSession } from '../database/entities/dialysis-session.entity';
import { PostSessionPrescription } from '../database/entities/post-session-prescription.entity';
import { HomeTreatment } from '../database/entities/home-treatment.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      DialysisSession,
      PostSessionPrescription,
      HomeTreatment,
    ]),
  ],
  controllers: [SessionsController],
  providers: [SessionsService],
})
export class SessionsModule {}
