import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
} from '@mikro-orm/decorators/legacy';

import { Background } from './background.entity.js';
import { Stat } from './stat.entity.js';

@Entity()
export class BackgroundStatBonus {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => Background)
  background!: Background;

  @ManyToOne(() => Stat)
  stat!: Stat;

  @Property()
  bonus!: number;
}