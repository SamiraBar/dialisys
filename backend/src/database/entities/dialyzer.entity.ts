import { Entity } from 'typeorm';
import { BaseDictionary } from './base-dictionary.entity';

@Entity('dialyzers')
export class Dialyzer extends BaseDictionary {}
