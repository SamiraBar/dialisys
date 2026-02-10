import { Entity } from 'typeorm';
import { BaseDictionary } from './base-dictionary.entity';

@Entity('drugs')
export class Drug extends BaseDictionary {}
