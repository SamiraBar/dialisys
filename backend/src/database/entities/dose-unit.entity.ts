import { Entity } from 'typeorm';
import { BaseDictionary } from './base-dictionary.entity';

@Entity('dose_units')
export class DoseUnit extends BaseDictionary {}
