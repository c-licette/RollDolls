import {
  Entity,
  PrimaryKey,
  ManyToOne,
  Unique,
} from '@mikro-orm/decorators/legacy';

import { Background } from './background.entity.js';
import { GameClass } from './game-class.entity.js';

@Entity()
@Unique({ properties: ['background', 'gameClass'] })
export class BackgroundClass {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => Background)
  background!: Background;

  @ManyToOne(() => GameClass)
  gameClass!: GameClass;
}