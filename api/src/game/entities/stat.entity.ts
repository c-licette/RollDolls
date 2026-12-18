
import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
} from '@mikro-orm/decorators/legacy';

import { StatFamily } from './stat-family.entity.js';

@Entity()
export class Stat {
  @PrimaryKey()
  id!: number;

  @Property({ unique: true })
  name!: string;

  @ManyToOne(() => StatFamily)
  family!: StatFamily;
}
