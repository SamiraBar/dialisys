import { Entity } from 'typeorm';
import { BaseDictionary } from './base-dictionary.entity';

@Entity('needle_types')
export class NeedleType extends BaseDictionary {}
