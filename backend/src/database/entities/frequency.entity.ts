import { Entity } from 'typeorm';
import { BaseDictionary } from './base-dictionary.entity';

@Entity('frequencies')
export class Frequency extends BaseDictionary {}
