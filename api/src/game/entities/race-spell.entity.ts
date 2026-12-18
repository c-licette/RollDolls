import {
  Entity,
  PrimaryKey,
  ManyToOne,
  Unique,
} from '@mikro-orm/decorators/legacy';

import { Race } from './race.entity.js';
import { Spell } from './spell.entity.js';

@Entity()
@Unique({ properties: ['race', 'spell'] })
export class RaceSpell {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => Race)
  race!: Race;

  @ManyToOne(() => Spell)
  spell!: Spell;
}