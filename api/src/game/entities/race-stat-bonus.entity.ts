import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
} from '@mikro-orm/decorators/legacy';

import { Race } from './race.entity.js';
import { Stat } from './stat.entity.js';

@Entity()
export class RaceStatBonus {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => Race)
  race!: Race;

  @ManyToOne(() => Stat)
  stat!: Stat;

  @Property()
  bonus!: number;
}