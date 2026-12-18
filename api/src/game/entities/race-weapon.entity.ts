import {
  Entity,
  PrimaryKey,
  ManyToOne,
  Unique,
} from '@mikro-orm/decorators/legacy';

import { Race } from './race.entity.js';
import { Weapon } from './weapon.entity.js';

@Entity()
@Unique({ properties: ['race', 'weapon'] })
export class RaceWeapon {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => Race)
  race!: Race;

  @ManyToOne(() => Weapon)
  weapon!: Weapon;
}