import { Entity } from 'typeorm';
import { BaseDictionary } from './base-dictionary.entity';

@Entity('catheter_types')
export class CatheterType extends BaseDictionary {}
