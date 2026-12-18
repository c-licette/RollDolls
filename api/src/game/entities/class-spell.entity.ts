import {
  Entity,
  PrimaryKey,
  ManyToOne,
  Unique,
} from '@mikro-orm/decorators/legacy';

import { GameClass } from './game-class.entity.js';
import { Spell } from './spell.entity.js';

@Entity()
@Unique({ properties: ['gameClass', 'spell'] })
export class ClassSpell {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => GameClass)
  gameClass!: GameClass;

  @ManyToOne(() => Spell)
  spell!: Spell;
}