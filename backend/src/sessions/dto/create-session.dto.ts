import {
  IsString,
  IsNumber,
  IsOptional,
  IsUUID,
  IsArray,
  IsDateString,
  ValidateNested,
  IsIn,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePostSessionPrescriptionDto {
  @IsUUID()
  drugId: string;

  @IsUUID()
  intakeRouteId: string;

  @IsNumber()
  dosage: number;

  @IsUUID()
  doseUnitId: string;

  @IsArray()
  @IsNumber({}, { each: true })
  sessionNumbers: number[];

  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;
}

export class CreateHomeTreatmentDto {
  @IsUUID()
  drugId: string;

  @IsUUID()
  intakeRouteId: string;

  @IsNumber()
  dosage: number;

  @IsUUID()
  doseUnitId: string;

  @IsUUID()
  frequencyId: string;

  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;
}

export class CreateSessionDto {
  @IsNumber()
  sessionNumber: number;

  @IsString()
  @IsIn(['HD', 'HDF', 'UF'])
  program: string;

  @IsOptional()
  @IsUUID()
  dialyzerId?: string;

  @IsOptional()
  @IsUUID()
  concentratorId?: string;

  @IsOptional()
  @IsNumber()
  concentratorVolume?: number;

  @IsOptional()
  @IsString()
  @IsIn(['needle', 'catheter'])
  injectionType?: string;

  @IsOptional()
  @IsUUID()
  needleId?: string;

  @IsOptional()
  @IsUUID()
  needleTypeId?: string;

  @IsOptional()
  @IsUUID()
  catheterId?: string;

  @IsOptional()
  @IsUUID()
  catheterTypeId?: string;

  @IsOptional()
  @IsNumber()
  bicarbonateValue?: number;

  @IsOptional()
  @IsString()
  bicarbonateUnit?: string;

  @IsOptional()
  @IsNumber()
  dryWeight?: number;

  @IsOptional()
  @IsString()
  anticoagulation?: string;

  @IsOptional()
  @IsNumber()
  anticoagulationVolume?: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreatePostSessionPrescriptionDto)
  postSessionPrescriptions?: CreatePostSessionPrescriptionDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateHomeTreatmentDto)
  homeTreatments?: CreateHomeTreatmentDto[];
}
