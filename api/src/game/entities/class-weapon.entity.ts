import {
  Entity,
  PrimaryKey,
  ManyToOne,
  Unique,
} from '@mikro-orm/decorators/legacy';

import { GameClass } from './game-class.entity.js';
import { Weapon } from './weapon.entity.js';

@Entity()
@Unique({ properties: ['gameClass', 'weapon'] })
export class ClassWeapon {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => GameClass)
  gameClass!: GameClass;

  @ManyToOne(() => Weapon)
  weapon!: Weapon;
}