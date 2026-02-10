import { Entity } from 'typeorm';
import { BaseDictionary } from './base-dictionary.entity';

@Entity('concentrators')
export class Concentrator extends BaseDictionary {}
