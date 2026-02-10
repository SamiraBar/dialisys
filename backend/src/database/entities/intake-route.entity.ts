import { Entity } from 'typeorm';
import { BaseDictionary } from './base-dictionary.entity';

@Entity('intake_routes')
export class IntakeRoute extends BaseDictionary {}
