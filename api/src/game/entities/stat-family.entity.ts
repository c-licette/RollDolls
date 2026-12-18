import { Collection } from '@mikro-orm/core';
import {
  Entity,
  PrimaryKey,
  Property,
  OneToMany,
} from '@mikro-orm/decorators/legacy';

import { Stat } from './stat.entity.js';

@Entity()
export class StatFamily {
  @PrimaryKey()
  id!: number;

  @Property({ unique: true })
  name!: string;

  @OneToMany(() => Stat, (stat) => stat.family)
  stats = new Collection<Stat>(this);
}