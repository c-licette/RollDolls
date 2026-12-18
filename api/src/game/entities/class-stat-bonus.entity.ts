import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
} from '@mikro-orm/decorators/legacy';

import { GameClass } from './game-class.entity.js';
import { Stat } from './stat.entity.js';

@Entity()
export class ClassStatBonus {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => GameClass)
  gameClass!: GameClass;

  @ManyToOne(() => Stat)
  stat!: Stat;

  @Property()
  bonus!: number;
}