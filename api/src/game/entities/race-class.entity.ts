import {
  Entity,
  PrimaryKey,
  ManyToOne,
  Unique,
} from '@mikro-orm/decorators/legacy';

import { Race } from './race.entity.js';
import { GameClass } from './game-class.entity.js';

@Entity()
@Unique({ properties: ['race', 'gameClass'] })
export class RaceClass {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => Race)
  race!: Race;

  @ManyToOne(() => GameClass)
  gameClass!: GameClass;
}